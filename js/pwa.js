(function () {
  'use strict';

  if (window.__VP_PWA_INIT__) return;
  window.__VP_PWA_INIT__ = true;

  var scriptEl =
    document.currentScript ||
    document.querySelector('script[src*="js/pwa.js"]');
  var scriptSrc = (scriptEl && scriptEl.src) || '';

  function resolveRootUrl(relPath) {
    if (scriptSrc) {
      try {
        return new URL('../' + relPath, scriptSrc).href;
      } catch (e) {}
    }
    return '/' + relPath;
  }

  function isStandalone() {
    return (
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  }

  // Keep <meta name="theme-color"> synchronized with data-theme
  function syncThemeColor() {
    var theme = document.documentElement.getAttribute('data-theme') || 'dark';
    var color = theme === 'light' ? '#f8fafc' : '#0a0e17';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    if (meta.getAttribute('content') !== color) {
      meta.setAttribute('content', color);
    }
  }

  syncThemeColor();
  if (typeof MutationObserver === 'function') {
    new MutationObserver(syncThemeColor).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  // Register Service Worker at site root
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    var proto = window.location.protocol;
    var host = window.location.hostname;
    if (proto !== 'https:' && host !== 'localhost' && host !== '127.0.0.1') {
      return;
    }

    var swUrl = resolveRootUrl('sw.js');
    var scopeUrl = resolveRootUrl('');
    navigator.serviceWorker
      .register(swUrl, { scope: new URL(scopeUrl).pathname })
      .catch(function () {});
  }

  if (document.readyState === 'complete') {
    registerServiceWorker();
  } else {
    window.addEventListener('load', registerServiceWorker, { once: true });
  }

  // Install prompt management
  var deferredPrompt = null;
  var pillEl = null;
  var footerBtn = null;

  function hideInstallUI(removeFooterBtn) {
    if (pillEl && pillEl.parentNode) {
      pillEl.parentNode.removeChild(pillEl);
      pillEl = null;
    }
    if (removeFooterBtn && footerBtn && footerBtn.parentNode) {
      footerBtn.parentNode.removeChild(footerBtn);
      footerBtn = null;
    }
  }

  async function triggerInstall() {
    if (!deferredPrompt) return false;
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    try {
      promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        hideInstallUI(true);
        return true;
      }
    } catch (e) {}
    return false;
  }

  window.vpPromptInstall = triggerInstall;

  function injectStyles() {
    if (document.getElementById('vp-pwa-styles')) return;
    var style = document.createElement('style');
    style.id = 'vp-pwa-styles';
    style.textContent =
      '.vp-pwa-pill{' +
        'position:fixed;bottom:20px;left:20px;z-index:990;' +
        'display:inline-flex;align-items:center;gap:8px;' +
        'padding:8px 10px 8px 12px;border-radius:9999px;' +
        'background:rgba(15,23,42,0.92);color:#f8fafc;' +
        'border:1px solid rgba(56,189,248,0.35);' +
        'box-shadow:0 12px 30px rgba(0,0,0,0.45);' +
        '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
        'font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;font-size:0.84rem;' +
      '}' +
      '[data-theme="light"] .vp-pwa-pill{' +
        'background:rgba(255,255,255,0.95);color:#0f172a;' +
        'border-color:rgba(2,132,199,0.35);box-shadow:0 12px 28px rgba(15,23,42,0.14);' +
      '}' +
      '.vp-pwa-install-btn{' +
        'border:none;border-radius:9999px;padding:6px 12px;' +
        'background:linear-gradient(135deg,#38bdf8 0%,#6366f1 100%);' +
        'color:#fff;font-weight:600;font-size:0.8rem;cursor:pointer;white-space:nowrap;' +
      '}' +
      '.vp-pwa-install-btn:hover{filter:brightness(1.08);}' +
      '.vp-pwa-close-btn{' +
        'border:none;background:transparent;color:inherit;opacity:0.65;' +
        'width:24px;height:24px;border-radius:9999px;cursor:pointer;' +
        'display:inline-flex;align-items:center;justify-content:center;font-size:0.85rem;' +
      '}' +
      '.vp-pwa-close-btn:hover{opacity:1;background:rgba(148,163,184,0.18);}' +
      '.vp-pwa-footer-btn{' +
        'background:none;border:none;padding:0;color:inherit;font:inherit;' +
        'cursor:pointer;text-decoration:underline;text-underline-offset:3px;' +
      '}' +
      '@media(max-width:480px){.vp-pwa-pill{left:14px;bottom:14px;}}';
    document.head.appendChild(style);
  }

  function renderInstallUI() {
    if (!deferredPrompt || isStandalone()) return;
    // Keep timed CBT exam interfaces completely distraction-free
    if (document.querySelector('.exam-navbar')) return;

    injectStyles();

    var footerLinks = document.querySelector('.footer-links');
    if (footerLinks && !footerBtn) {
      footerBtn = document.createElement('button');
      footerBtn.type = 'button';
      footerBtn.className = 'vp-pwa-footer-btn';
      footerBtn.textContent = 'Install App';
      footerBtn.addEventListener('click', triggerInstall);
      footerLinks.appendChild(footerBtn);
    }

    var dismissed = false;
    try {
      dismissed = sessionStorage.getItem('vp_pwa_dismissed') === '1';
    } catch (e) {}
    if (dismissed || pillEl || !document.body) return;

    pillEl = document.createElement('div');
    pillEl.className = 'vp-pwa-pill';
    pillEl.setAttribute('role', 'region');
    pillEl.setAttribute('aria-label', 'Install Web App');

    var label = document.createElement('span');
    label.textContent = 'Install Website App';

    var installBtn = document.createElement('button');
    installBtn.type = 'button';
    installBtn.className = 'vp-pwa-install-btn';
    installBtn.textContent = 'Install';
    installBtn.addEventListener('click', triggerInstall);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'vp-pwa-close-btn';
    closeBtn.setAttribute('aria-label', 'Dismiss install prompt');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', function () {
      try {
        sessionStorage.setItem('vp_pwa_dismissed', '1');
      } catch (e) {}
      hideInstallUI(false);
    });

    pillEl.appendChild(label);
    pillEl.appendChild(installBtn);
    pillEl.appendChild(closeBtn);
    document.body.appendChild(pillEl);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderInstallUI, { once: true });
    } else {
      renderInstallUI();
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    hideInstallUI(true);
  });
})();
