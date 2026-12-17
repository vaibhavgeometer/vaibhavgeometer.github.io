/**
 * UNPG Padrauna & DDUGU B.Sc. Mathematics & Physics Semester Exams
 * Master Mock Test Series Dataset (15 Official Examination Papers · 750 MCQs · 2023–2026)
 * All questions verified against official syllabus & university examination papers.
 */

window.MOCK_TESTS_DATA = {
  "MAT301F_2023-24": {
    "id": "MAT301F_2023-24",
    "name": "MAT301F: Ring Theory & Linear Algebra (2023-24)",
    "course_code": "MAT301F",
    "course_title": "Ring Theory & Linear Algebra",
    "subject": "Mathematics",
    "year": "2023-24",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Part 1 (Q1–Q25)",
        "url": "https://youtu.be/VdhPVBk58oE?si=0fRnZcUPTTW8APHX",
        "yt_id": "VdhPVBk58oE"
      },
      {
        "title": "Part 2 (Q26–Q50)",
        "url": "https://youtu.be/t9ccXShpBmo",
        "yt_id": "t9ccXShpBmo"
      }
    ],
    "questions": [
      {
        "id": "MAT301F_2023-24_Q1",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q01.png",
        "question": "38. correct f: IR2 x IR2 IR is a bilinear if",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If $R$ is commutative, then for any $f(x)=\\sum_i a_i x^i$ and $g(x)=\\sum_j b_j x^j$ in $R[x]$, the coefficient of $x^k$ in $f(x)g(x)$ is $\\sum_{i+j=k} a_i b_j = \\sum_{i+j=k} b_j a_i$, which equals the coefficient of $x^k$ in $g(x)f(x)$, so (i) is true. If $R$ has unity $1_R$, then the constant polynomial $1_R \\in R[x]$ satisfies $1_R \\cdot f(x) = f(x) \\cdot 1_R = f(x)$ for all $f(x) \\in R[x]$, so (ii) is also true."
      },
      {
        "id": "MAT301F_2023-24_Q2",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q02.png",
        "question": "38. correct f: IR2 x IR2 * IR is a bilinear 38. form",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition, a ring $(R, +, \\cdot)$ must be closed under both addition and multiplication (forming an abelian group under $+$ and a semigroup under $\\cdot$ with distributivity). Commutativity under multiplication fails in non-commutative rings such as $M_2(\\mathbb{R})$, and multiplicative inverses need not exist (e.g., in $\\mathbb{Z}$, or for $0$ in any nontrivial ring), making (B), (C), and (D) false."
      },
      {
        "id": "MAT301F_2023-24_Q3",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q03.png",
        "question": "49. Consider statement: the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The characteristic of a ring $R$ with unity $1$ is the smallest positive integer $n$ such that $n \\cdot 1 = 0$ (if such $n$ exists). In $(\\mathbb{Z}_6, +_6, \\times_6)$, $n \\cdot [1]_6 = [n]_6 = [0]_6$ holds if and only if $6 \\mid n$, so the smallest positive integer is $6$."
      },
      {
        "id": "MAT301F_2023-24_Q4",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q04.png",
        "question": "44. Let T: R 2 R 2 transformation (4,5) be a linear",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A prime field is a field that contains no proper subfields, and every prime field is isomorphic to either $\\mathbb{Q}$ or $\\mathbb{Z}_p$ ($p$ prime). $(\\mathbb{Z}, +, \\cdot)$ is not a field, while $(\\mathbb{R}, +, \\cdot)$ and $(\\mathbb{C}, +, \\cdot)$ both properly contain $\\mathbb{Q}$; hence $(\\mathbb{Q}, +, \\cdot)$ is the only prime field listed."
      },
      {
        "id": "MAT301F_2023-24_Q5",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q05.png",
        "question": "The homomorphism (t) of rings R pnto R' is an isomorphism iff the kernel of (t) is : V-(A) Ker = (O) (B) Ker R",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A surjective ring homomorphism $\\phi: R \\to R'$ is an isomorphism if and only if it is injective. Since $\\phi$ is an additive group homomorphism, $\\phi(a) = \\phi(b) \\iff \\phi(a - b) = 0' \\iff a - b \\in \\operatorname{Ker}\\phi$, so $\\phi$ is injective if and only if $\\operatorname{Ker}\\phi = \\{0\\}$."
      },
      {
        "id": "MAT301F_2023-24_Q6",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q06.png",
        "question": "The homomorphism (t) of rings R 5. onto R' is an isomorphism iff the kernel of (t) is : V-(A) Ker = (O) (B) Ker R",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Treating $r$ as a typesetter glitch for $x$ (as confirmed by \"$g(r) = 2x^2 + 3x$ in $\\mathbb{Z}_4[x]$\"), we compute $f(x)g(x) = (2x^3 + 3x + 2)(2x^2 + 3x) = 4x^5 + 6x^4 + 6x^3 + 13x^2 + 6x \\equiv 2x^4 + 2x^3 + x^2 + 2x \\pmod{4}$ in $\\mathbb{Z}_4[x]$. Since $2 \\not\\equiv 0 \\pmod{4}$ while $4 \\equiv 0 \\pmod{4}$, the leading nonzero term is $2x^4$, so $\\deg(f(x)g(x)) = 4$."
      },
      {
        "id": "MAT301F_2023-24_Q7",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q07.png",
        "question": "7. Thc quotient ring Z x? + I > is : 7. (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Define the evaluation homomorphism $\\phi: \\mathbb{Z}[x] \\to \\mathbb{Z}[i]$ by $\\phi(f(x)) = f(i)$. Clearly $\\phi$ is surjective onto $\\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$, and by the division algorithm by the monic polynomial $x^2 + 1$ in $\\mathbb{Z}[x]$, $\\ker(\\phi) = \\langle x^2 + 1 \\rangle$; hence by the First Isomorphism Theorem, $\\mathbb{Z}[x]/\\langle x^2 + 1 \\rangle \\cong \\mathbb{Z}[i]$."
      },
      {
        "id": "MAT301F_2023-24_Q8",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q08.png",
        "question": "43. 44. Let T: V2(R) V3(R) be a linear transformation defined y, y), Vx,y e V2(R) Then",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "With $f(x) = x^4 + \\sqrt{3}x^2 + \\sqrt{2}x + 3$ and $g(x) = x^4 - \\sqrt{3}x^2 - \\sqrt{2}x + 3$, their sum is $f(x) + g(x) = 2x^4 + 6$, whose coefficients all lie in $\\mathbb{Q}$, so $f(x) + g(x) \\in \\mathbb{Q}[x]$. Meanwhile $f(x) - g(x) = 2\\sqrt{3}x^2 + 2\\sqrt{2}x \\notin \\mathbb{Q}[x]$ and $g(x) \\notin \\mathbb{Q}[x]$, so (B), (C), and (D) are false."
      },
      {
        "id": "MAT301F_2023-24_Q9",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q09.png",
        "question": "9. Let Z[r] , Q[rl denote the Xing of polynomials over the ring of integers Z and the ring of rational numbers respectively. Consider",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Under the intended polynomials over $\\mathbb{Q}$ ($x$ in place of $r$, comma before $h$, and $l(x) = x^2 + ix + i^2$ with $i^2 = -1$ misprinted as $e(x)$), $f(x) = x^2 + x + 2 \\in \\mathbb{Z}[x] \\subset \\mathbb{Q}[x]$ and $h(x) = x^3 + \\frac{7}{3}x^2 + \\frac{8}{9} \\in \\mathbb{Q}[x]$, whereas $g(x) = x^2 + \\sqrt{2}x + 4 \\notin \\mathbb{Q}[x]$ ($\\sqrt{2} \\notin \\mathbb{Q}$) and $l(x) = x^2 + ix - 1 \\notin \\mathbb{Q}[x]$ ($i \\notin \\mathbb{Q}$). Note that (A)-(C) are immediately false regardless since all three assert $g \\in \\mathbb{Z}[x]$ or $g \\in \\mathbb{Q}[x]$."
      },
      {
        "id": "MAT301F_2023-24_Q10",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q10.png",
        "question": "IO. e Q[rl Consider the ring R = x2 + 1 > Then : (A) R is a field",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "As shown in Q7, $R = \\mathbb{Z}[x]/\\langle x^2 + 1 \\rangle \\cong \\mathbb{Z}[i]$, the ring of Gaussian integers. Since $\\mathbb{Z}[i]$ is a subring (with unity) of the field $\\mathbb{C}$, it is an integral domain (and in fact a Euclidean domain, PID, and UFD, making (C) and (D) false), while it is not a field because $2$ has no multiplicative inverse in $\\mathbb{Z}[i]$ (making (A) false)."
      },
      {
        "id": "MAT301F_2023-24_Q11",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q11.png",
        "question": "(ii) Then (B) (D) There exists",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Both (B) and (C) fail as general properties of a PID, so two options are strictly correct answers. In the PID $\\mathbb{Z}$, the ideal $\\langle 4 \\rangle$ is not prime (falsifying (B)), and the zero ideal $\\langle 0 \\rangle$ is prime (since $\\mathbb{Z}$ is an integral domain) yet not maximal because $\\langle 0 \\rangle \\subsetneq \\langle 2 \\rangle \\subsetneq \\mathbb{Z}$ (falsifying (C); only every nonzero prime ideal in a PID is maximal)."
      },
      {
        "id": "MAT301F_2023-24_Q12",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q12.png",
        "question": "38. correct f: IR2 x IR2 IR is a bilinear if",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Statement (i) is false because $M_{2\\times 2}(\\mathbb{Z})$ is non-commutative and possesses zero divisors, e.g. $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$. Statement (ii) is false because $6$ is composite and $\\mathbb{Z}_6$ has zero divisors ($2 \\cdot 3 \\equiv 0 \\pmod 6$), so $\\mathbb{Z}_6$ is not an integral domain and hence not a field."
      },
      {
        "id": "MAT301F_2023-24_Q13",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q13.png",
        "question": "13. 1325 .(C,) Both (i) and (ii) are true (V.)) Both (i) and (ii) are' false Which of the following rings is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "$\\mathbb{Z}$ and $\\mathbb{Z}[i]$ are Euclidean domains (hence UFDs), and $\\mathbb{Z}[x]$ is a UFD by Gauss's theorem since $\\mathbb{Z}$ is a UFD. In $\\mathbb{Z}[\\sqrt{-5}]$, using the norm $N(a+b\\sqrt{-5})=a^2+5b^2$, the only units are $\\pm 1$ and no elements have norm $2$ or $3$, so $6 = 2 \\cdot 3 = (1+\\sqrt{-5})(1-\\sqrt{-5})$ has two non-associate factorizations into irreducibles."
      },
      {
        "id": "MAT301F_2023-24_Q14",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q14.png",
        "question": "14. Choose the correct statements . is a field having Z[iJ two elements is a field having",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the Euclidean domain $\\mathbb{Z}[i]$, $N(1+i) = 1^2+1^2 = 2$ is prime, so $1+i$ is irreducible and $\\langle 1+i \\rangle$ is maximal, making $\\mathbb{Z}[i]/\\langle 1+i \\rangle$ a field. Since $(1+i)(1-i) = 2$ and $i \\equiv -1 \\pmod{\\langle 1+i \\rangle}$, the surjective homomorphism $\\phi: \\mathbb{Z}[i] \\to \\mathbb{Z}_2$ defined by $\\phi(a+bi) = (a+b)\\bmod 2$ has kernel $\\langle 1+i \\rangle$, giving $\\mathbb{Z}[i]/\\langle 1+i \\rangle \\cong \\mathbb{Z}_2$ with $2$ elements."
      },
      {
        "id": "MAT301F_2023-24_Q15",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q15.png",
        "question": "15. 16. Where symbols have therr usua meanings. Which of the following is a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Options (A), (B), and (C) are all Euclidean domains: $\\mathbb{Z}$ with $d(n)=|n|$, the univariate polynomial ring $\\mathbb{R}[x]$ over the field $\\mathbb{R}$ with $d(f)=\\deg(f)$, and the field $\\mathbb{C}$ with constant Euclidean function $d(z)=1$ for $z \\neq 0$ (since $a = (ab^{-1})b + 0$). Only (D) fails to be a Euclidean domain (for $n \\ge 2$, $M_n(\\mathbb{R})$ is non-commutative and has zero divisors)."
      },
      {
        "id": "MAT301F_2023-24_Q16",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q16.png",
        "question": "15. 16. Where symbols have therr usua meanings. Which of the following is a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Statement (i) is true because $ab = ac$ implies $a(b-c)=0$, and having no zero divisors with $a \\neq 0$ yields $b=c$. Statement (ii) is true because for any nonzero $a$ in a finite integral domain $D$, left multiplication $x \\mapsto ax$ is injective by (i) and therefore surjective on the finite set $D$, providing a multiplicative inverse for $a$."
      },
      {
        "id": "MAT301F_2023-24_Q17",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q17.png",
        "question": "17. If WI and VV2 are two subspaces of V(F) then VVIUW2 is also a subspace if : 17.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "If $W_1 \\subseteq W_2$, then $W_1 \\cup W_2 = W_2$, which is a subspace of $V(F)$, so (B) is a valid sufficient ('if') condition. Options (A) and (C) are impossible since $0 \\in W_1 \\cap W_2$ implies $0 \\notin W_1 \\setminus W_2$ and $W_1 \\cap W_2 \\neq \\emptyset$, and (D) is false because (B) holds."
      },
      {
        "id": "MAT301F_2023-24_Q18",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q18.png",
        "question": "18. Consider. statements : the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Statement (ii) is true since $x^2 - 4 = (x-2)(x+2)$ factors into non-units in $\\mathbb{Z}[x]$ (with $f(r)$ a minor typo for $f(x)$). However, statement (i) prints $f(r) = zx^2 + 4$ in both English and Hindi with $z$ undefined: its irreducibility over $\\mathbb{Q}$ is undetermined as printed (e.g., irreducible over $\\mathbb{Q}$ if $z = 2$, reducible over $\\mathbb{Q}$ if $z = -1$, and a unit if $z = 0$), making a unique choice between (B) and (C) impossible."
      },
      {
        "id": "MAT301F_2023-24_Q19",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q19.png",
        "question": "19. 19. following thc Consider",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Statement (i) is true: if a prime $p$ in an integral domain factors as $p = ab$, then $p \\mid ab$ implies $p \\mid a$ or $p \\mid b$ (say $a = pc$), so $p(1 - cb) = 0$ and $cb = 1$, proving $b$ is a unit. Statement (ii) is also true because $2 = (1+i)(1-i)$ in $\\mathbb{Z}[i]$ with $N(1\\pm i) = 2 \\neq 1$, so neither factor is a unit and $2$ is not irreducible."
      },
      {
        "id": "MAT301F_2023-24_Q20",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q20.png",
        "question": "2 is not irreduciDl (ii) Where the symbols have their usual meanings. Then",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Taking the ambient space to be $\\mathbb{R}^3(\\mathbb{R})$ (printed with dropped superscript $3$ as $R(R)$), options (A), (B), and (D) are subspaces since each contains $(0,0,0)$ and is closed under vector addition and scalar multiplication. Option (C) is not a subspace because $(0,0,0) \\notin W$ ($0+0+0 = 0 \\neq 1$)."
      },
      {
        "id": "MAT301F_2023-24_Q21",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q21.png",
        "question": "19. 19. following thc Consider",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Under the standard ring-theoretic definition, a zero divisor in a commutative ring $R$ is a nonzero element $a \\in R$ for which there exists a nonzero $b \\in R$ with $ab = 0$. Since $3$ and $5$ are prime, $\\mathbb{Z}_3$ and $\\mathbb{Z}_5$ are fields (hence integral domains), so every nonzero element is a unit and neither ring has any zero divisors. Thus (A), (B), and (C) are false, and (D) is true."
      },
      {
        "id": "MAT301F_2023-24_Q22",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q22.png",
        "question": "22. If the set of vectors (0, 1, a), (1, a, 1), (a, 1,0) of V3(R) are linearly dependent, then the values of 'a' are .",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Three vectors in $V_3(\\mathbb{R})$ are linearly dependent if and only if the determinant of the matrix formed by them vanishes: $\\det \\begin{pmatrix} 0 & 1 & a \\\\ 1 & a & 1 \\\\ a & 1 & 0 \\end{pmatrix} = -1(-a) + a(1 - a^2) = 2a - a^3 = a(2 - a^2) = 0$. Solving over $\\mathbb{R}$ gives $a = 0$ or $a = \\pm\\sqrt{2}$."
      },
      {
        "id": "MAT301F_2023-24_Q23",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q23.png",
        "question": "23. Consider statements : the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Statement (i) is true: in any integral domain every prime is irreducible, and in a PID if $p$ is irreducible and $p \\mid ab$ with $p \\nmid a$, then the ideal $(p,a) = (d)$ must satisfy $d$ is a unit (since $d \\mid p$ and $p$ is irreducible), giving $1 = up + va$ and hence $p \\mid b = upb + vab$. Statement (ii) is also true: in any Euclidean domain, every nonzero ideal $I$ is generated by an element $b \\in I$ of minimal Euclidean norm, because for any $a \\in I$ the division algorithm $a = qb + r$ forces $r = a - qb \\in I$ to be $0$."
      },
      {
        "id": "MAT301F_2023-24_Q24",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q24.png",
        "question": "24. 24. follcNång Consider the statements :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By Eisenstein's irreducibility criterion, $x^5 + 4x^2 + 2 \\in \\mathbb{Z}[x]$ is irreducible over $\\mathbb{Q}$ using the prime $p = 2$ ($2 \\nmid 1$, $2 \\mid 4$, $2 \\mid 2$, and $2^2 \\nmid 2$). Likewise, $x^3 + 9x^2 + 3 \\in \\mathbb{Z}[x]$ is irreducible over $\\mathbb{Q}$ using the prime $p = 3$ ($3 \\nmid 1$, $3 \\mid 9$, $3 \\mid 3$, and $3^2 \\nmid 3$). Hence both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2023-24_Q25",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q25.png",
        "question": "LICLu 25. unc rational numbers. The",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Suppose $c_1 \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + c_2 \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix} + c_3 \\begin{pmatrix} 0 & 2 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$ for $c_1, c_2, c_3 \\in \\mathbb{R}$. Equating the $(2,1)$, $(1,1)$, and $(1,2)$ entries sequentially gives $c_1 = 0$, $c_1 + c_2 = 0 \\implies c_2 = 0$, and $c_1 + 2c_3 = 0 \\implies c_3 = 0$. Therefore the three matrices are linearly independent, and they cannot form a basis because $\\dim \\operatorname{Mat}_{2\\times 2}(\\mathbb{R}) = 4 > 3$."
      },
      {
        "id": "MAT301F_2023-24_Q26",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q26.png",
        "question": "Let WI and W2 be two subspaces 26. of a vector space V. Then • WI + VV2 = W U W WI + VV2 = W n W",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Because $W_1 + W_2 = \\{w_1 + w_2 : w_1 \\in W_1, w_2 \\in W_2\\}$ is a subspace containing $W_1 \\cup W_2$, we have $\\operatorname{span}(W_1 \\cup W_2) \\subseteq W_1 + W_2$. Conversely, every $w_1 + w_2 \\in W_1 + W_2$ is a linear combination of elements in $W_1 \\cup W_2$, so $W_1 + W_2 = \\operatorname{span}(W_1 \\cup W_2)$."
      },
      {
        "id": "MAT301F_2023-24_Q27",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q27.png",
        "question": "27. 28. Which of the following is linear transformation from R2 to R2 (C) = (x2,y)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ must satisfy $T(0,0) = (0,0)$ and $T(au + bv) = aT(u) + bT(v)$. Options (A) and (D) fail $T(0,0) = (0,0)$ since $T(0,0) = (1,0)$ and $(0,2)$ respectively, and (C) fails homogeneity since $T(2,0) = (4,0) \\neq 2T(1,0)$, whereas (B) $T(x,y) = (x+y, x-y)$ is linear with matrix $\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$."
      },
      {
        "id": "MAT301F_2023-24_Q28",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q28.png",
        "question": "27. 28. Which of the following is linear transformation from R2 to R2 (C) = (x2,y)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In linear algebra terminology, subspaces $W_1$ and $W_2$ are called disjoint when $W_1 \\cap W_2 = \\{0\\}$, so $\\dim(W_1 \\cap W_2) = 0$. By the dimension theorem $\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)$, it follows that $\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2$."
      },
      {
        "id": "MAT301F_2023-24_Q29",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q29.png",
        "question": "29. The matrix representation of the bilinear form on 1/2(R) defined ,yD, (X2,Y2)) = by",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "As printed in both columns, $f((x_1, y_1), (x_2, y_2)) = x_1 y_1 + x_2 y_2$ is not a bilinear form at all—for instance, $f(2(1,1), (0,0)) = 4 \\neq 2 = 2f((1,1), (0,0))$—so no bilinear-form matrix representation exists. Moreover, the typo cannot be uniquely repaired: changing the intended form to the standard inner product $f((x_1, x_2), (y_1, y_2)) = x_1 y_1 + x_2 y_2$ (or $x_1 x_2 + y_1 y_2$) gives $\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}$ (C), whereas $f((x_1, y_1), (x_2, y_2)) = x_1 y_2 + x_2 y_1$ (as well as naive substitution into $x_1 y_1 + x_2 y_2$) gives $\\begin{bmatrix} -2 & 0 \\\\ 0 & 2 \\end{bmatrix}$ (B)."
      },
      {
        "id": "MAT301F_2023-24_Q30",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q30.png",
        "question": "the (C) (D) ordered basis , B = -1), (1,1)) of14(R) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Here $\\mathbb{C}(\\mathbb{R})$ denotes the field of complex numbers $\\mathbb{C}$ viewed as a vector space over $\\mathbb{R}$. Since every $z \\in \\mathbb{C}$ can be written uniquely as $a \\cdot 1 + b \\cdot i$ with $a, b \\in \\mathbb{R}$, $\\{1, i\\}$ is a basis over $\\mathbb{R}$, giving $\\dim_{\\mathbb{R}} \\mathbb{C} = 2$."
      },
      {
        "id": "MAT301F_2023-24_Q31",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q31.png",
        "question": "-021 (D) The dimension of C (IR) is • 30. 31.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Under the stated hypotheses alone ($V, W$ of equal finite dimension and $T: V \\to W$ linear), neither statement holds in general: for example, taking $V = W = \\mathbb{R}^n$ ($n \\ge 1$) and the zero map $T = 0$, $T$ is linear between equal finite-dimensional spaces, yet $T$ is not one-one and $\\operatorname{Rank}(T) = 0 \\neq n = \\dim(V)$. Hence neither (i) nor (ii) is true in general."
      },
      {
        "id": "MAT301F_2023-24_Q32",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q32.png",
        "question": "32. -3 The symmetric corresponds to form q(x, y, z)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Writing $q(x,y,z) = \\begin{bmatrix} x & y & z \\end{bmatrix} A \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}$ with a symmetric matrix $A = [a_{ij}]$, the diagonal entries are the coefficients of $x^2, y^2, z^2$ ($3, -1, 1$), and each off-diagonal entry $a_{ij} = a_{ji}$ is half the coefficient of the corresponding cross term: $a_{12} = 4/2 = 2$, $a_{13} = 8/2 = 4$, and $a_{23} = -6/2 = -3$. This gives the matrix in (A)."
      },
      {
        "id": "MAT301F_2023-24_Q33",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q33.png",
        "question": "form q(x,y,z) = 3x2 + 4xy — Y2 + 8xz — 6yz + z2 is : -3 (B) (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "With respect to the standard basis of $\\mathbb{R}^2$, the column vector representation of $T(a, b)$ is $[T]\\begin{bmatrix} a \\\\ b \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} a \\\\ b \\end{bmatrix} = \\begin{bmatrix} a + 2b \\\\ -a + 2b \\end{bmatrix}$. Thus $T(a, b) = (a + 2b, -a + 2b)$."
      },
      {
        "id": "MAT301F_2023-24_Q34",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q34.png",
        "question": "33. 34. Let T: IR2 be a linear transformation whose matrix representation with respect to",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the Rank-Nullity Theorem, for any linear transformation $T: \\mathbb{R}^5 \\to \\mathbb{R}^7$, $\\operatorname{rank}(T) = \\dim(\\operatorname{Im}(T)) \\le \\dim(\\mathbb{R}^5) = 5 < 7 = \\dim(\\mathbb{R}^7)$. Since $\\operatorname{Im}(T)$ can never equal $\\mathbb{R}^7$, no such linear transformation can be onto, so the count is $0$."
      },
      {
        "id": "MAT301F_2023-24_Q35",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q35.png",
        "question": "35. If x and y are two vectors in a real inner product space and if Ilxll llyll, then < x + y,x—",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In a real inner product space, symmetry and bilinearity give $\\langle x + y, x - y \\rangle = \\langle x, x \\rangle - \\langle x, y \\rangle + \\langle y, x \\rangle - \\langle y, y \\rangle = \\|x\\|^2 - \\|y\\|^2$. Since $\\|x\\| = \\|y\\|$, it follows that $\\langle x + y, x - y \\rangle = 0$."
      },
      {
        "id": "MAT301F_2023-24_Q36",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q36.png",
        "question": "36. Consider the following subsets of WI = ((x,y, z)€IR3 l/V2 — ((x,y, z) e IR312x 7 y -F 3z = O)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "$W_1$ is not a subspace because $(0, 0, 0) \\notin W_1$ (division by $z = 0$ is undefined), and $W_4$ is not a subspace because $(0, 0, 0) \\notin W_4$ ($0 \\neq 1$). $W_2$ is the solution set of the homogeneous linear equation $2x - 7y + 3z = 0$, so it is a subspace. For $(x, y, z) \\in \\mathbb{R}^3$, $x^2 + y^2 = 0 \\iff x = y = 0$, so $W_3 = \\{(0, 0, z) : z \\in \\mathbb{R}\\}$ is the $z$-axis, which is also a subspace."
      },
      {
        "id": "MAT301F_2023-24_Q37",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q37.png",
        "question": "37. Consider statements : the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Statement (i) is true because if $\\dim(V) = n < \\infty$, the dual basis corresponding to any basis of $V$ has $n$ linearly independent elements spanning $V^*$, so $\\dim(V^*) = \\dim(V)$. Statement (ii) is true because any linear functional $f: \\mathbb{R}^2 \\to \\mathbb{R}$ satisfies $f(x, y) = x f(1, 0) + y f(0, 1) = ax + by$ with $a = f(1, 0), b = f(0, 1) \\in \\mathbb{R}$."
      },
      {
        "id": "MAT301F_2023-24_Q38",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q38.png",
        "question": "38. correct f: IR2 x IR2 * IR is a bilinear 38. form",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A function $f: \\mathbb{R}^2 \\times \\mathbb{R}^2 \\to \\mathbb{R}$ is bilinear iff it is linear in $(a_1, a_2)$ and linear in $(b_1, b_2)$ separately, meaning every term must be of degree $1$ in $(a_1, a_2)$ and degree $1$ in $(b_1, b_2)$. Only $f((a_1, a_2), (b_1, b_2)) = a_1 b_2 + a_2 b_1 = \\begin{bmatrix} a_1 & a_2 \\end{bmatrix}\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix}$ satisfies this; (A), (C), and (D) contain quadratic terms in a single argument ($a_1 a_2$ or $b_1 b_2$) and fail homogeneity/additivity."
      },
      {
        "id": "MAT301F_2023-24_Q39",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q39.png",
        "question": "39. Consider the statements : followino",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Statement (i) is true: if $\\sum_{k=1}^m c_k v_k = 0$ for distinct nonzero orthogonal vectors $v_k$, taking the inner product with $v_j$ yields $c_j \\|v_j\\|^2 = 0$, forcing $c_j = 0$ since $v_j \\neq 0$. Statement (ii) is false: under the standard definition of an orthogonal subset ($u \\neq v \\implies \\langle u, v \\rangle = 0$), since $\\langle 0, v \\rangle = 0$ for all $v$, sets containing the zero vector (such as $\\{0\\}$ or $\\{0, e_1\\}$) are orthogonal, which is precisely why (i) explicitly requires nonzero vectors."
      },
      {
        "id": "MAT301F_2023-24_Q40",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q40.png",
        "question": "40. 41. (D) Neither (i) nor (ii) is true Let V be an inner product space and x, y e V. Then Ili + ylL2 +",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By the parallelogram law in any inner product space, expanding $\\|x + y\\|^2 = \\|x\\|^2 + \\langle x, y \\rangle + \\langle y, x \\rangle + \\|y\\|^2$ and $\\|x - y\\|^2 = \\|x\\|^2 - \\langle x, y \\rangle - \\langle y, x \\rangle + \\|y\\|^2$ and adding cancels the cross terms, yielding $\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$."
      },
      {
        "id": "MAT301F_2023-24_Q41",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q41.png",
        "question": "40. 41. (D) Neither (i) nor (ii) is true Let V be an inner product space and x, y e V. Then Ili + ylL2 +",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "All three visible matrices $A_1, B_1, B_2$ are $3 \\times 3$ upper triangular matrices with three distinct eigenvalues ($\\{1,2,3\\}$, $\\{0,-1,3\\}$, and $\\{0,2,3\\}$, respectively), so each is diagonalizable over $\\mathbb{R}$, making statements (A), (B), and (C) false. The matrix $B_3$ in (D) also has three distinct eigenvalues ($\\{1,3,4\\}$) and is diagonalizable, but the predicate after $B_3$ (`is diagonalizable` vs `is not diagonalizable`) is cut off at the bottom edge of `Q41.png` (and absent from `Q42.png`), making a unique answer impossible to verify."
      },
      {
        "id": "MAT301F_2023-24_Q42",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q42.png",
        "question": "42. 43. In IR4, let WI = and The ortho normalize",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Applying the Gram-Schmidt process to $w_1 = (1,0,1,0)$ and $w_2 = (1,1,1,1)$ gives the second orthogonal vector $v_2 = w_2 - \\frac{\\langle w_2, w_1\\rangle}{\\langle w_1, w_1\\rangle}w_1 = (1,1,1,1) - \\frac{2}{2}(1,0,1,0) = (0,1,0,1)$, whose norm is $\\|v_2\\| = \\sqrt{2}$. Normalizing yields the second orthonormal vector $u_2 = \\frac{v_2}{\\|v_2\\|} = \\frac{1}{\\sqrt{2}}(0,1,0,1)$, which is not among (A)-(D) since every listed option has norm $\\sqrt{2} \\neq 1$."
      },
      {
        "id": "MAT301F_2023-24_Q43",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q43.png",
        "question": "43. 44. Let T: V2(R) V3(R) be a linear defined transformation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Setting $T(x,y) = (x+y, x-y, y) = (0,0,0)$ yields $y = 0$ and then $x = 0$, so $\\ker(T) = \\{(0,0)\\}$ and nullity $\\nu(T) = 0$. By the rank-nullity theorem, $\\rho(T) = \\dim(V_2(\\mathbb{R})) - \\nu(T) = 2 - 0 = 2$ (equivalently, $T(1,0)=(1,1,0)$ and $T(0,1)=(1,-1,1)$ are linearly independent)."
      },
      {
        "id": "MAT301F_2023-24_Q44",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q44.png",
        "question": "44. Let T: R2 + R2 be a linear such that transformation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Expressing $(x,y)$ in the basis $\\{(2,3), (1,0)\\}$ of $\\mathbb{R}^2$ gives $(x,y) = \\frac{y}{3}(2,3) + \\left(x - \\frac{2y}{3}\\right)(1,0)$. By linearity of $T$, $T(x,y) = \\frac{y}{3}T(2,3) + \\left(x - \\frac{2y}{3}\\right)T(1,0) = \\frac{y}{3}(4,5) + (0,0) = \\left(\\frac{4y}{3}, \\frac{5y}{3}\\right)$."
      },
      {
        "id": "MAT301F_2023-24_Q45",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q45.png",
        "question": "45. 46. If V is a finite dimensional vector space and V • is its dual is the dual of V • then :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For any finite-dimensional vector space $V$ over a field $F$, $\\dim(V) = \\dim(V^*) = \\dim(V^{**})$. Since two finite-dimensional vector spaces over the same field are isomorphic if and only if they have the same dimension, $V$ is isomorphic to both $V^*$ and $V^{**}$."
      },
      {
        "id": "MAT301F_2023-24_Q46",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q46.png",
        "question": "46. 46. but not to v V is isomorphic to both V • and V • •",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For the set in (A), $(1,2,3) + (-1,-2,0) + (0,0,-3) = (0,0,0)$ (its matrix has determinant $0$), so the vectors are linearly dependent and hence not a basis of $\\mathbb{R}^3(\\mathbb{R})$. The sets in (B), (C), and (D) have nonzero determinants $-4$, $-1$, and $6$, respectively, so each is a basis."
      },
      {
        "id": "MAT301F_2023-24_Q47",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q47.png",
        "question": "47. (B) (D) Which True :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Every subspace of a vector space must be nonempty and contain the zero vector, so the empty set is never a subspace; hence (A) is false. Meanwhile, (B) holds for any $1$-dimensional vector space, (C) holds (e.g., intersecting a non-subspace singleton with the whole space), and (D) holds by uniqueness of the additive identity."
      },
      {
        "id": "MAT301F_2023-24_Q48",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q48.png",
        "question": "(D) Zero of subspace is the zero or vector space MathVath 48.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Over $\\mathbb{R}$, $\\{u+v, u-v, u+v+w\\}$ is linearly independent ($\\det = -2 \\neq 0$, so (A) is true modulo minor typos), while $\\{u+v, 2u+v, u-v\\}$ is linearly dependent (spanning at most $\\operatorname{span}(u,v)$, so (B) is false) and $\\{u, u+v, u+v+w\\}$ is linearly independent ($\\det = 1 \\neq 0$, so (C) is false). However, option (D) is completely cut off in English and truncated in Hindi at `{u, v+w, v-w} रैखिक ...`; because $\\{u, v+w, v-w\\}$ is linearly independent ($\\det = -2 \\neq 0$), whether (D) is also true (`independent`) or false (`dependent`) cannot be verified from `Q48.png` (nor from `Q49.png`)."
      },
      {
        "id": "MAT301F_2023-24_Q49",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q49.png",
        "question": "49. Consider statement: the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For any linear map $T$, linearity requires $T(2,0,2) = 2T(1,0,1) = 2(1,0) = (2,0) \\neq (0,2)$, so no such transformation exists and (i) is false. Since $\\{(1,0), (0,1)\\}$ is a basis of $\\mathbb{R}^2$, prescribing images arbitrarily on this basis uniquely defines a linear transformation $T : \\mathbb{R}^2 \\to \\mathbb{R}^3$ via $T(x,y) = (x+2y, x+2y, x+2y)$, so (ii) is true."
      },
      {
        "id": "MAT301F_2023-24_Q50",
        "year": "2023-24",
        "course_code": "MAT301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2023-24/Q50.png",
        "question": "50. followrng Consider the statements :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since $P_n(\\mathbb{R})$ is the space of polynomials of degree $\\le n$ with $\\dim(P_n(\\mathbb{R})) = n + 1$, we have $\\dim(\\operatorname{Hom}(P_2(\\mathbb{R}), P_3(\\mathbb{R}))) = \\dim(P_2(\\mathbb{R})) \\cdot \\dim(P_3(\\mathbb{R})) = 3 \\cdot 4 = 12 \\neq 6$, so (i) is false. For (ii), $\\dim(\\operatorname{Hom}(\\mathbb{R}^3, M_{2\\times 2}(\\mathbb{R}))) = 3 \\cdot (2 \\times 2) = 12$, so (ii) is true and only (ii) is correct."
      }
    ]
  },
  "MAT301F_2024-25": {
    "id": "MAT301F_2024-25",
    "name": "MAT301F: Ring Theory & Linear Algebra (2024-25)",
    "course_code": "MAT301F",
    "course_title": "Ring Theory & Linear Algebra",
    "subject": "Mathematics",
    "year": "2024-25",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/9Jz4dCNDlQo?si=plSN4jsnFQu9aRQr",
        "yt_id": "9Jz4dCNDlQo"
      }
    ],
    "questions": [
      {
        "id": "MAT301F_2024-25_Q1",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q01.png",
        "question": "Consider the following statements 1. 1. If the ring R is commutative then the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If $R$ is commutative, then for any $f(x)=\\sum_i a_i x^i$ and $g(x)=\\sum_j b_j x^j$ in $R[x]$, the $k$-th coefficient of $fg$ is $\\sum_{i+j=k} a_i b_j = \\sum_{i+j=k} b_j a_i$, which equals the $k$-th coefficient of $gf$, so $R[x]$ is commutative and (i) is true. If $R$ has unity $1_R$, then the constant polynomial $1_R$ satisfies $1_R \\cdot f(x) = f(x) \\cdot 1_R = f(x)$ for all $f(x)\\in R[x]$, so $R[x]$ has unity and (ii) is true."
      },
      {
        "id": "MAT301F_2024-25_Q2",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q02.png",
        "question": "Consider the following statements 2. l. 2. thqfäfüq —",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $O_R$ is the additive identity of the ring $R$, $O_R + O_R = O_R$. By distributivity, for every $a \\in R$, $aO_R = a(O_R + O_R) = aO_R + aO_R$, and cancelling $aO_R$ in the additive group $(R,+)$ yields $aO_R = O_R$; similarly $O_Ra = (O_R + O_R)a = O_Ra + O_Ra$ gives $O_Ra = O_R$. Options (B), (C), and (D) fail in general rings such as $\\mathbb{Z}$."
      },
      {
        "id": "MAT301F_2024-25_Q3",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q03.png",
        "question": "3. Consider the following statements (i) In a principal ideal domain, an element is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In any integral domain every prime element is irreducible, and in a principal ideal domain every irreducible element $p$ generates a maximal (hence prime) ideal $\\langle p \\rangle$, making $p$ prime; thus (i) is true. Since $\\mathbb{R}$ is a field, the polynomial ring $\\mathbb{R}[x]$ is a Euclidean domain (under polynomial degree) and hence a principal ideal domain, so (ii) is true."
      },
      {
        "id": "MAT301F_2024-25_Q4",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q04.png",
        "question": "q-q $Tfft - 3. 4. Consider the following statements (ii)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For $f(x) = x^5 - 10x^2 + 5 \\in \\mathbb{Z}[x]$, prime $p=5$ divides all coefficients except the leading coefficient $1$, and $5^2 \\nmid 5$, so by Eisenstein's criterion it is irreducible over $\\mathbb{Q}$. For $f(x) = x^4 - 4x^2 + 2 \\in \\mathbb{Z}[x]$, prime $p=2$ divides all coefficients except the leading coefficient $1$, and $2^2 \\nmid 2$, so by Eisenstein's criterion it is also irreducible over $\\mathbb{Q}$; hence both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q5",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q05.png",
        "question": "Here Q denotes the field of all rational numbers. 1325 5. MAT 301",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The ring of integers $\\mathbb{Z}$ is a Euclidean domain with Euclidean valuation $d(n) = |n|$ for $n \\neq 0$, so (i) is true. When $F$ is a field, the polynomial ring $F[x]$ is a Euclidean domain with Euclidean valuation $d(f) = \\deg(f)$ for $f \\neq 0$ (and even if read literally as the rational function field $F(x)$, every field is trivially a Euclidean domain), so (ii) is true."
      },
      {
        "id": "MAT301F_2024-25_Q6",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q06.png",
        "question": "5. 6. Consider the following statements The ring of integers Z is an Euclidean domain.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For any prime $p$, substituting $x = t+1$ into $\\phi_p(x) = \\frac{x^p-1}{x-1}$ yields $\\phi_p(t+1) = \\sum_{k=1}^p \\binom{p}{k} t^{k-1}$, which is irreducible over $\\mathbb{Q}$ by Eisenstein's criterion with prime $p$ since $p \\mid \\binom{p}{k}$ for $1 \\le k \\le p-1$ and $p^2 \\nmid p$, so (i) is true. Over the field $\\mathbb{Z}_2$, $F(x) = x^3 + x^2 + 1$ has degree $3$ and no roots in $\\mathbb{Z}_2$ since $F(0) = 1 \\neq 0$ and $F(1) = 1 \\neq 0$, hence $F(x)$ is irreducible over $\\mathbb{Z}_2$ and (ii) is true."
      },
      {
        "id": "MAT301F_2024-25_Q7",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q07.png",
        "question": "7. Choose the correct statements : / (2 is a field With 3 elements (BE Z[iJ/",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In the Euclidean domain $\\mathbb{Z}[i]$, the element $2+i$ has norm $N(2+i) = 2^2 + 1^2 = 5$, which is a rational prime, so $2+i$ is irreducible and $\\langle 2+i \\rangle$ is a maximal ideal; thus $\\mathbb{Z}[i]/\\langle 2+i \\rangle$ is a field. Since $i \\equiv -2$ and $5 = (2+i)(2-i) \\equiv 0 \\pmod{2+i}$, the natural map $\\mathbb{Z} \\to \\mathbb{Z}[i]/\\langle 2+i \\rangle$ is surjective with kernel $5\\mathbb{Z}$, giving $\\mathbb{Z}[i]/\\langle 2+i \\rangle \\cong \\mathbb{Z}_5$, a field with $5$ elements."
      },
      {
        "id": "MAT301F_2024-25_Q8",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q08.png",
        "question": "8. 1325 Gaussain integer and (2 + i) denotes the ideal ofZ[i]. Let R and S be two rings and",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By definition, a ring homomorphism $\\phi: R \\to S$ satisfies $\\phi(xy) = \\phi(x)\\phi(y)$ for all $x, y \\in R$. By induction on $n \\in \\mathbb{N}$ ($n \\ge 1$), $\\phi(x^1) = (\\phi(x))^1$ and $\\phi(x^{k+1}) = \\phi(x^k x) = \\phi(x^k)\\phi(x) = (\\phi(x))^k\\phi(x) = (\\phi(x))^{k+1}$, so (B) holds in general, whereas (A), (C), and (D) fail for the identity homomorphism on $\\mathbb{Z}$."
      },
      {
        "id": "MAT301F_2024-25_Q9",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q09.png",
        "question": "9. Let R is a commutative ring. Then which of the following is ab = ba V e R (C) a3 = a V a R",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition, a ring $R$ is commutative if and only if multiplication is commutative, i.e., $ab = ba$ for all $a, b \\in R$. Statements (B), (C), and (D) do not hold for arbitrary commutative rings (each fails, for example, in $R = \\mathbb{Z}$)."
      },
      {
        "id": "MAT301F_2024-25_Q10",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q10.png",
        "question": "9. Let R is a commutative ring. Then whicb the following is ab = ba V R (B) a2 = a V a E R",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a commutative ring $R$ with unity and an ideal $A$ of $R$, $A$ is prime (resp. maximal) by definition only when $A \\neq R$, matching the requirement $1+A \\neq 0+A$ in $R/A$. Zero-divisor freedom in $R/A$ is equivalent to $ab \\in A \\Rightarrow a \\in A$ or $b \\in A$, so $R/A$ is an integral domain iff $A$ is prime; by the Correspondence Theorem, $R/A$ has only trivial ideals (equivalently, is a field) iff $A$ is maximal, so both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q11",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q11.png",
        "question": "11. 12. Consider the following statements (i) Let D be an integral domain. Then every",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In an integral domain $D$, every prime element $p$ is irreducible: if $p = ab$, then $p \\mid ab$ implies $p \\mid a$ or $p \\mid b$ (say $a = pc$), giving $p(1 - cb) = 0$ and hence $cb = 1$ since $p \\neq 0$ and $D$ has no zero divisors, so $b$ is a unit; thus (ii) is true. However, (i) is false in general because an irreducible element need not be prime in a non-UFD integral domain—for example, in $\\mathbb{Z}[\\sqrt{-5}]$, $2$ is irreducible (as $a^2 + 5b^2 = 2$ has no integer solutions) yet $2 \\mid (1+\\sqrt{-5})(1-\\sqrt{-5}) = 6$ while $2 \\nmid (1 \\pm \\sqrt{-5})$."
      },
      {
        "id": "MAT301F_2024-25_Q12",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q12.png",
        "question": "11. 12. Consider the following statements (i) Let D be an integral domain. Then every",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For (i), in a Boolean ring ($x^2 = x$ for all $x \\in R$), $(x+x)^2 = x+x$ yields $2x = 0$ (so $x = -x$), and expanding $(a+b)^2 = a+b$ gives $ab + ba = 0$, whence $ab = -ba = ba$, proving $R$ is commutative. For (ii), by distributivity in any ring $(a+b)^2 = a^2 + ab + ba + b^2$, and commutativity ($ba = ab$) gives $a^2 + 2ab + b^2$ (where $2ab := ab + ab$), so both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q13",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q13.png",
        "question": "13. 14. Choose the correct statement : (A) Char (ZZ OZ.) = 2 ...e (B) Char (zz Z,) =",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For rings $\\mathbb{Z}_m$ and $\\mathbb{Z}_k$ ($m, k \\ge 2$), the direct sum $\\mathbb{Z}_m \\oplus \\mathbb{Z}_k$ has unity $(1, 1)$, so $n(1, 1) = (0, 0)$ if and only if $m \\mid n$ and $k \\mid n$, giving $\\operatorname{char}(\\mathbb{Z}_m \\oplus \\mathbb{Z}_k) = \\operatorname{lcm}(m, k)$. Therefore $\\operatorname{char}(\\mathbb{Z}_2 \\oplus \\mathbb{Z}_4) = \\operatorname{lcm}(2, 4) = 4$, whereas $\\operatorname{char}(\\mathbb{Z}_2 \\oplus \\mathbb{Z}_2) = 2$ and $\\operatorname{char}(\\mathbb{Z}_3 \\oplus \\mathbb{Z}_9) = 9$."
      },
      {
        "id": "MAT301F_2024-25_Q14",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q14.png",
        "question": "13. 14. Choose the correct statement : (A) Char (ZZ OZ.) = 2 ...e (B) Char (zz Z,) =",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For (i), $(\\mathbb{R}, +, \\cdot)$ is a field, so every non-zero real number $a$ has a multiplicative inverse $1/a \\in \\mathbb{R}$ and is therefore a unit. For (ii), since $5$ is prime, $\\mathbb{Z}_5$ is a field (hence an integral domain) and $ab \\equiv 0 \\pmod 5$ implies $a \\equiv 0$ or $b \\equiv 0 \\pmod 5$, so $\\mathbb{Z}_5$ has no non-zero zero divisors; thus both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q15",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q15.png",
        "question": "t 5. Consider the following statements (ii) Then : (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For (i), in an integral domain $ab = ac$ gives $a(b - c) = 0$; since $a \\neq 0$ and there are no zero divisors, $b - c = 0$, so $b = c$ (cancellation law holds, true). For (ii), in $\\mathbb{Z}_5$, $2 \\cdot 3 \\equiv 1 \\pmod 5$, so $2$ is a unit (and $\\mathbb{Z}_5$ has no zero divisors), making (ii) false."
      },
      {
        "id": "MAT301F_2024-25_Q16",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q16.png",
        "question": "t 5. Consider the following statements (ii) Then : (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For (i), $2 \\in 2\\mathbb{Z} \\cup 3\\mathbb{Z}$ and $3 \\in 2\\mathbb{Z} \\cup 3\\mathbb{Z}$, yet $2 + 3 = 5 \\notin 2\\mathbb{Z} \\cup 3\\mathbb{Z}$, so $2\\mathbb{Z} \\cup 3\\mathbb{Z}$ is not closed under addition and is not a subring of $\\mathbb{Z}$. For (ii), $2\\mathbb{Z}$ is non-empty ($0 \\in 2\\mathbb{Z}$) and closed under subtraction ($2m - 2n = 2(m-n) \\in 2\\mathbb{Z}$) and multiplication ($(2m)(2n) = 2(2mn) \\in 2\\mathbb{Z}$), so under the standard B.Sc. definition of a subring (not requiring unity) it is a subring of $\\mathbb{Z}$; hence only (ii) is true."
      },
      {
        "id": "MAT301F_2024-25_Q17",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q17.png",
        "question": "17. Consider the following statements 17. q ftqg (z,x) z[x)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Statement (i) is false because $\\mathbb{Z}[x]/\\langle x \\rangle \\cong \\mathbb{Z}$, which is an integral domain but not a field (e.g. $\\langle x \\rangle \\subsetneq \\langle 2, x \\rangle \\subsetneq \\mathbb{Z}[x]$). However, statement (ii) contains the undefined symbol $z$ in $\\langle z, x \\rangle$ in both English and Hindi, making the ideal ill-defined in $\\mathbb{Z}[x]$ (likely a fatal misprint of handwritten $2$ from $\\langle 2, x \\rangle$, for which $\\mathbb{Z}[x]/\\langle 2, x \\rangle \\cong \\mathbb{Z}_2$ would be a field and make (B) true, whereas treating $z$ as an arbitrary integer makes (ii) false and gives (D)); hence a unique rigorous answer is impossible."
      },
      {
        "id": "MAT301F_2024-25_Q18",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q18.png",
        "question": "17. Consider the following statements 18. (i) Let Z is the ring of all integers. Then the ideal (x) is a maximal ideal in",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In the ring $(\\mathbb{Z}_7, +_7, \\times_7)$ with unity $1$, the additive order of $1$ (and the least positive integer $n$ such that $n \\cdot x = 0$ for all $x \\in \\mathbb{Z}_7$) is $n = 7$. Hence $\\operatorname{char}(\\mathbb{Z}_7) = 7$."
      },
      {
        "id": "MAT301F_2024-25_Q19",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q19.png",
        "question": "Consider the following statements (i) The set of all integers Z is a ring but it is not a field under the operations of usual addition",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For (i), $(\\mathbb{Z}, +, \\cdot)$ satisfies all ring axioms, but it is not a field because elements such as $2 \\in \\mathbb{Z} \\setminus \\{0\\}$ have no multiplicative inverse in $\\mathbb{Z}$. For (ii), in any field $F$, every non-zero element $a$ has an inverse $a^{-1} \\in F$, so $ab = 0$ with $a \\neq 0$ implies $b = a^{-1}(ab) = 0$; hence $F$ has no zero divisors and is an integral domain, making both (i) and (ii) true."
      },
      {
        "id": "MAT301F_2024-25_Q20",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q20.png",
        "question": "Consider the following statements (i) The set Of all integers Z is a ring but it is not a field under the operations of usual addition",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For (i), if $D$ is a finite integral domain and $a \\in D \\setminus \\{0\\}$, the left-multiplication map $x \\mapsto ax$ is injective by cancellation and hence surjective because $D$ is finite, yielding a unity and an inverse for $a$, so $D$ is a field. For (ii), for every prime $p$, $(\\mathbb{Z}_p, +_p, \\times_p)$ is a finite commutative ring with unity $1 \\neq 0$ and no zero divisors (since $p \\mid ab \\implies p \\mid a$ or $p \\mid b$), so it is a finite integral domain and hence a field; thus both (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q21",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q21.png",
        "question": "Consider the following statements (i) The ring of rational numbers Q has characteristic zero. (ii) The ring of real number",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For both $\\mathbb{Q}$ and $\\mathbb{R}$, no positive integer $n$ satisfies $n \\cdot 1 = 0$, since $1 + \\dots + 1$ ($n$ times) equals $n \\neq 0$. Therefore, both rings have characteristic $0$, so both statements (i) and (ii) are true."
      },
      {
        "id": "MAT301F_2024-25_Q22",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q22.png",
        "question": "Consider the following statements (i) The ring of rational numbers Q has characteristic zero. (ii) The ring of real number",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In $\\mathbb{Z}_3[x]$, coefficients are reduced modulo $3$, giving $f(x) + g(x) = (2+1)x^3 + (1+1)x + (1+1) \\equiv 2x + 2 \\pmod{3}$. Since the leading coefficient $2 \\not\\equiv 0 \\pmod{3}$ is on $x^1$, $\\deg(f(x) + g(x)) = 1$."
      },
      {
        "id": "MAT301F_2024-25_Q23",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q23.png",
        "question": "f*qfäftga 23. 24. Consider the following statements (i)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using the multiplicative norm $N(a + b\\sqrt{-5}) = a^2 + 5b^2$, we have $N(1 + 3\\sqrt{-5}) = 1 + 45 = 46 = 2 \\cdot 23$. Neither $2$ nor $23$ can be expressed as $a^2 + 5b^2$ with $a, b \\in \\mathbb{Z}$, so any factorization of $1 + 3\\sqrt{-5}$ forces one factor to have norm $1$ (a unit $\\pm 1$), making $1 + 3\\sqrt{-5}$ irreducible. However, $(1 + 3\\sqrt{-5})(1 - 3\\sqrt{-5}) = 46 = 2 \\cdot 23$ shows $(1 + 3\\sqrt{-5}) \\mid 2 \\cdot 23$, whereas $46 \\nmid 4 = N(2)$ and $46 \\nmid 529 = N(23)$, so $1 + 3\\sqrt{-5}$ divides neither $2$ nor $23$ and is not prime."
      },
      {
        "id": "MAT301F_2024-25_Q24",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q24.png",
        "question": "23. 24. Consider the following statements (i) (ii)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Any ring homomorphism $\\phi : \\mathbb{Z} \\to \\mathbb{Z}$ is additive, so $\\phi(n) = n\\phi(1)$ for all $n \\in \\mathbb{Z}$, and multiplicative, so $\\phi(1) = \\phi(1 \\cdot 1) = \\phi(1)^2$. Thus $\\phi(1) \\in \\{0, 1\\}$, yielding exactly $2$ ring homomorphisms: the zero map $\\phi(n) = 0$ and the identity map $\\phi(n) = n$."
      },
      {
        "id": "MAT301F_2024-25_Q25",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q25.png",
        "question": "11 24. 1325 25. (C) Both (i) and (ii) are true",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Adding the two polynomials cancels the irrational terms, giving $f(x) + g(x) = 2x^5 + 7 \\in \\mathbb{Q}[x]$. In contrast, $f(x)$, $g(x)$, and $f(x) - g(x) = 2\\sqrt{5}x^2 + 2\\sqrt{7}x - 1$ each have irrational coefficients and therefore do not belong to $\\mathbb{Q}[x]$ (nor to $\\mathbb{Q}(x)$, since $\\mathbb{R}[x] \\cap \\mathbb{Q}(x) = \\mathbb{Q}[x]$)."
      },
      {
        "id": "MAT301F_2024-25_Q26",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q26.png",
        "question": "Consider the polynomials : Then : following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Each of $W_1$ and $W_2$ is defined by a single nontrivial linear equation in $\\mathbb{R}^5$, so $\\dim(W_1) = 4$ and $\\dim(W_2) = 4$. The intersection $W_1 \\cap W_2$ is defined by the two linearly independent equations $a_1 - a_3 - a_4 = 0$ and $a_2 = 0$, giving $\\dim(W_1 \\cap W_2) = 5 - 2 = 3$. By the dimension formula, $\\dim(W_1 + W_2) = 4 + 4 - 3 = 5 = \\dim(\\mathbb{R}^5)$, so $W_1 + W_2 = \\mathbb{R}^5$."
      },
      {
        "id": "MAT301F_2024-25_Q27",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q27.png",
        "question": "(B) dim(W1 + W2) 4 (C) dim(W1 n W2) = 4 1325 (A) Wt+VVz=1RS (B) dim(W1 Wz) = 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Here $\\dim(P_3(\\mathbb{R})) = 4 = \\dim(M_{2\\times 2}(\\mathbb{R}))$. If $f \\in \\ker(T)$, then $f$ is a polynomial of degree at most $3$ with four distinct roots $0, 1, 2, 3$, which forces $f = 0$ identically. Thus $\\operatorname{nullity}(T) = 0$ and $\\operatorname{rank}(T) = 4$, so $T$ is both one-to-one and onto between $4$-dimensional spaces, i.e., $T$ is invertible."
      },
      {
        "id": "MAT301F_2024-25_Q28",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q28.png",
        "question": "27. Let T: Mzxz(lR) be defined by forall t) e P3(1R). Then: T is singular",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The map $T(x, y) = (-x, -y) = -(x, y)$ satisfies $T(\\alpha u + \\beta v) = \\alpha T(u) + \\beta T(v)$ for all $u, v \\in \\mathbb{R}^2$ and $\\alpha, \\beta \\in \\mathbb{R}$, so it is a linear transformation. Options (A), (B), and (D) are nonlinear: in (A), $T(0, 0) = (0, 1) \\neq (0, 0)$; in (B), $T(2, 2) = (4, -2) \\neq 2T(1, 1)$; in (D), $T(-1, 0) = (1, 0) \\neq -T(1, 0)$."
      },
      {
        "id": "MAT301F_2024-25_Q29",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q29.png",
        "question": "(B) (D) The (lxl,y) number",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the rank-nullity theorem, any linear transformation $T : \\mathbb{Z}_5^7 \\to \\mathbb{Z}_5^3$ satisfies $\\operatorname{nullity}(T) = 7 - \\operatorname{rank}(T) \\ge 7 - 3 = 4 > 0$, so $\\ker(T) \\neq \\{0\\}$ and $T$ cannot be one-one (also $|\\mathbb{Z}_5^7| = 5^7 > 5^3 = |\\mathbb{Z}_5^3|$). Hence there are $0$ one-one linear transformations."
      },
      {
        "id": "MAT301F_2024-25_Q30",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q30.png",
        "question": "30. 31. Let T:1R2 Pi(1R) be defined by T(a, b) a + bx. Then matrix of T -1 relative to standard",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Relative to the standard ordered bases $\\beta = \\{(1, 0), (0, 1)\\}$ of $\\mathbb{R}^2$ and $\\gamma = \\{1, x\\}$ of $P_1(\\mathbb{R})$, we have $T(1, 0) = 1$ and $T(0, 1) = x$, so $[T]_\\beta^\\gamma = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Hence $T^{-1}(1) = (1, 0)$ and $T^{-1}(x) = (0, 1)$, giving $[T^{-1}]_\\gamma^\\beta = ([T]_\\beta^\\gamma)^{-1} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$."
      },
      {
        "id": "MAT301F_2024-25_Q31",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q31.png",
        "question": "30. 31. Let T:1R2 Pi(1R) be defined by T(a, b) a + bx. Then matrix of T -1 relative to standard",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The image of $T$ is $\\{(x_1, x_2, x_3, 0) \\mid x_1, x_2, x_3 \\in \\mathbb{R}\\}$, spanned by the linearly independent set $\\{(1,0,0,0), (0,1,0,0), (0,0,1,0)\\}$, so $\\operatorname{rank}(T) = 3$. By the Rank–Nullity Theorem, $\\operatorname{nullity}(T) = \\dim(\\mathbb{R}^5) - \\operatorname{rank}(T) = 5 - 3 = 2$ (explicitly, $\\ker(T) = \\{(0, a_2, -a_2, 0, a_5) \\mid a_2, a_5 \\in \\mathbb{R}\\}$ has basis $\\{(0,1,-1,0,0), (0,0,0,0,1)\\}$)."
      },
      {
        "id": "MAT301F_2024-25_Q32",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q32.png",
        "question": "32. Let be a linear transformation such that = (1,0.2) and = (1.—1.4). Then T@ll) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Expressing $(8,11)$ in the basis $\\{(1,1), (2,3)\\}$ gives $\\alpha + 2\\beta = 8$ and $\\alpha + 3\\beta = 11$, which yields $\\beta = 3$ and $\\alpha = 2$. By linearity of $T$, $T(8,11) = 2T(1,1) + 3T(2,3) = 2(1,0,2) + 3(1,-1,4) = (5, -3, 16)$."
      },
      {
        "id": "MAT301F_2024-25_Q33",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q33.png",
        "question": "32. Let be a linear transformation such that = (1,0.2) and = (1.—1.4). Then T@ll) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Because a subspace $W \\subseteq V$ inherits the addition of $V$, for any $x \\in W$ we have $x + \\overline{0}_W = x = x + \\overline{0}_V$ in $V$, so cancellation yields $\\overline{0}_W = \\overline{0}_V$; thus (i) is true. Likewise, the additive inverse $-_W x$ of $x$ in $W$ satisfies $x + (-_W x) = \\overline{0}_W = \\overline{0}_V$ in $V$, so by uniqueness of additive inverses in $V$ it equals the negative of $x$ in $V$; thus (ii) is false."
      },
      {
        "id": "MAT301F_2024-25_Q34",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q34.png",
        "question": "34. 35. Consider the following subsets of IR3. = ((ar,a2.aD E IR31ai2 +",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For $W_1$, since $a_1^2 \\ge 0$, $a_2^2 \\ge 0$, and $|a_3| \\ge 0$ for real $a_1, a_2, a_3$, we have $a_1^2 + a_2^2 + |a_3| = 0 \\iff a_1 = a_2 = a_3 = 0$, so $W_1 = \\{(0,0,0)\\}$ is the trivial subspace of $\\mathbb{R}^3$. Under the clearly intended domain $\\mathbb{R}^3$ for $W_2$, the condition $a_1 - a_2 = a_3 - 2a_1 \\iff 3a_1 - a_2 - a_3 = 0$ is a homogeneous linear equation, so $W_2$ is also a subspace of $\\mathbb{R}^3$."
      },
      {
        "id": "MAT301F_2024-25_Q35",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q35.png",
        "question": "34. 35. Consider the following subsets of = (Car, az.aD E IR31ai2 + azz + la31 = O)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In any vector space $V$, (A) the intersection of any family of subspaces is a subspace, (B) the union $W_1 \\cup W_2$ of two subspaces is a subspace if and only if $W_1 \\subseteq W_2$ or $W_2 \\subseteq W_1$, and (C) the sum $W_1 + W_2$ of two subspaces is a subspace. Since all three statements hold, (D) is correct."
      },
      {
        "id": "MAT301F_2024-25_Q36",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q36.png",
        "question": "36. If Sl and Sz are subsets of a vector space V. Then which of the following is a correct statement ? n tt(A) span(S1) n span(S2) G",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Because $S_1 \\subseteq S_1 \\cup S_2$ and $S_2 \\subseteq S_1 \\cup S_2$, monotonicity of linear span gives $\\operatorname{span}(S_1) \\subseteq \\operatorname{span}(S_1 \\cup S_2)$ and $\\operatorname{span}(S_2) \\subseteq \\operatorname{span}(S_1 \\cup S_2)$, so (B) always holds. Counterexamples refute the others for general subsets: (A) fails for $S_1 = \\{(1,0),(0,1)\\}, S_2 = \\{(1,1),(1,-1)\\}$ in $\\mathbb{R}^2$; (C) fails for $S_1 = \\{1\\}$ in $\\mathbb{R}$; and (D) fails for $S_1 = \\{1\\}, S_2 = \\{-1\\}$ in $\\mathbb{R}$ (where $S_1 + S_2 = \\{0\\}$)."
      },
      {
        "id": "MAT301F_2024-25_Q37",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q37.png",
        "question": "36. If Sl and Sz are subsets of a vector space V. Then which of the following is a correct statement ? n tt(A) span(S1) n span(S2) G",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Over the scalar field $\\mathbb{C}$ of $M_{2 \\times 2}(\\mathbb{C})$, we have $\\begin{pmatrix} i & 0 \\\\ 0 & 0 \\end{pmatrix} = i \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$, so the two matrices are linearly dependent, making (B) true. For the other options: (A) is false since the second matrix is $-2$ times the first; (C) is false since any set containing $0$ is linearly dependent; and (D) is false since $c_1(x^3 + 2x^2) + c_2(3x^2 + 6x^3) = (2c_1 + 3c_2)x^2 + (c_1 + 6c_2)x^3 = 0$ implies $c_1 = c_2 = 0$ ($\\det\\begin{pmatrix}2 & 3\\\\ 1 & 6\\end{pmatrix} = 9 \\neq 0$)."
      },
      {
        "id": "MAT301F_2024-25_Q38",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q38.png",
        "question": "a Ineary nt set In P3(1R) 38. Which of the following is true ? (A) dim IR2 (IR) = 4 dim (IR) 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Viewing $\\mathbb{C}^2$ as a vector space over $\\mathbb{R}$, a basis is $\\{(1,0), (i,0), (0,1), (0,i)\\}$, so $\\dim \\mathbb{C}^2(\\mathbb{R}) = 4$, making (B) true. Meanwhile, $\\dim \\mathbb{R}^2(\\mathbb{R}) = \\dim \\mathbb{C}^2(\\mathbb{C}) = \\dim \\mathbb{Q}^2(\\mathbb{Q}) = 2$, so (A), (C), and (D) are false."
      },
      {
        "id": "MAT301F_2024-25_Q39",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q39.png",
        "question": "a Ineary nt set In P3(1R) 38. Which of the following is true ? (A) dim IR2 (IR) = 4 dim (IR) 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Reading `dim[(V, W)` as the typesetter glyph corruption of $\\dim \\mathcal{L}(V, W) = \\dim(V) \\cdot \\dim(W)$ for the space of linear transformations over $\\mathbb{Z}_2$: in (i), $\\dim(\\mathbb{Z}_2^3)\\dim(\\mathbb{Z}_2^2) = 3 \\cdot 2 = 6$, and in (ii), $\\dim(P_2(\\mathbb{Z}_2))\\dim(M_{2\\times 2}(\\mathbb{Z}_2)) = 3 \\cdot 4 = 12$. Hence both (i) and (ii) are correct."
      },
      {
        "id": "MAT301F_2024-25_Q40",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q40.png",
        "question": "38. Which of the following is true ? (A) dim IR2 (IR) = 4 dim (IR) 4 (C) dim C2 (C) = 8 (D) dim QZ(Q) = 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Let $\\beta = \\{v_1, v_2\\}$ with $v_1 = (1,0)$ and $v_2 = (1,1)$, and write $f_i(x,y) = a_i x + b_i y$. The dual basis conditions $f_i(v_j) = \\delta_{ij}$ give $f_1(1,0) = a_1 = 1$, $f_1(1,1) = 1 + b_1 = 0 \\implies b_1 = -1$ (so $f_1(x,y) = x - y$), and $f_2(1,0) = a_2 = 0$, $f_2(1,1) = 0 + b_2 = 1 \\implies b_2 = 1$ (so $f_2(x,y) = y$)."
      },
      {
        "id": "MAT301F_2024-25_Q41",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q41.png",
        "question": "41. Let T:IR3 —i IR3 be a linear transformation defined by - x 120 x 0 2 3 y , then T is:",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The matrix representation $A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 2 & 3 \\\\ 0 & 0 & 5 \\end{pmatrix}$ relative to the standard basis of $\\mathbb{R}^3$ is upper triangular, so its eigenvalues are its diagonal entries $1, 2, 5$. Because all three eigenvalues are distinct over $\\mathbb{R}$, $T$ is diagonalizable. Furthermore, $\\det(A) = 10 \\neq 0$, so $T$ is nonsingular with $\\operatorname{rank}(T) = 3$ and $\\operatorname{nullity}(T) = 0$."
      },
      {
        "id": "MAT301F_2024-25_Q42",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q42.png",
        "question": "41. Let T:IR3 —i IR3 be a linear transformation defined by - x 120 x 0 2 3 y , then T is:",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the Cauchy-Schwarz inequality in any inner product space $V$ over $F$ ($\\mathbb{R}$ or $\\mathbb{C}$), $|\\langle x, y \\rangle| \\le \\|x\\|\\|y\\|$ for all $x, y \\in V$ (equivalently $|\\langle x, y \\rangle|^2 \\le \\|x\\|^2 \\|y\\|^2$, which is missing the square on the left-hand side in (C)). Options (A) and (B) have the inequality reversed."
      },
      {
        "id": "MAT301F_2024-25_Q43",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q43.png",
        "question": "41. Let T:IR3 —i IR3 be a linear transformation defined by - x 120 x 0 2 3 y , then T is:",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Expanding the squared norms in an inner product space yields $\\|x + y\\|^2 + \\|x - y\\|^2 = (\\|x\\|^2 + 2\\operatorname{Re}\\langle x, y \\rangle + \\|y\\|^2) + (\\|x\\|^2 - 2\\operatorname{Re}\\langle x, y \\rangle + \\|y\\|^2) = 2(\\|x\\|^2 + \\|y\\|^2)$. Options (A), (B), and (D) do not hold identically for all $x, y \\in V$."
      },
      {
        "id": "MAT301F_2024-25_Q44",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q44.png",
        "question": "44. An orthonormal basis for IRS is : 44. 45. . . , 0(1.1.1)) {(10F 1 (0.1,0), (0.0.1))",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The standard basis $\\{(1,0,0), (0,1,0), (0,0,1)\\}$ consists of three mutually orthogonal unit vectors spanning $\\mathbb{R}^3$, so it is an orthonormal basis. Even interpreting `(1,00)` as $(1,0,0)$, options (A), (C), and (D) fail orthogonality because $(1,0,0)\\cdot \\frac{1}{\\sqrt{2}}(1,1,0) = \\frac{1}{\\sqrt{2}} \\neq 0$, $\\frac{1}{\\sqrt{2}}(0,1,1)\\cdot(0,1,0) = \\frac{1}{\\sqrt{2}} \\neq 0$, and $\\frac{1}{\\sqrt{3}}(1,1,1)\\cdot(0,0,1) = \\frac{1}{\\sqrt{3}} \\neq 0$, respectively."
      },
      {
        "id": "MAT301F_2024-25_Q45",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q45.png",
        "question": "44. An orthonormal is: 44. 45. (D) (å(l.l i).å . (1.-1.0), (0.0.1)) For x = (m, = (bt,b2) in",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "An inner product must be bilinear, symmetric, and positive-definite ($\\langle x, x \\rangle > 0$ for all $x \\neq 0$). Only $\\langle x, y \\rangle = a_1 b_1 + a_2 b_2$ (the standard Euclidean dot product) satisfies all axioms, since $a_1^2 + a_2^2 > 0$ for $(a_1, a_2) \\neq (0,0)$; options (A), (B), and (C) fail positive-definiteness at $(0,1)$, $(1,0)$, and $(1,-1)$ (giving $0, 0, -2$ respectively)."
      },
      {
        "id": "MAT301F_2024-25_Q46",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q46.png",
        "question": "44. An orthonormal is: 44. 45. (D) (å(l.l i).å . (1.-1.0), (0.0.1)) For x = (m, = (bt,b2) in",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Because $V$ is finite-dimensional over $\\mathbb{R}$, its dual space $V^*$ has a dual basis of the same cardinality, so $\\dim(V^*) = \\dim(V)$ and (i) is true. Moreover, since $x \\neq 0$, $\\{x\\}$ extends to a basis $\\{x, v_2, \\dots, v_n\\}$ of $V$, and defining $f \\in V^*$ by $f(x) = 1$ and $f(v_i) = 0$ for $i \\ge 2$ shows (ii) is also true."
      },
      {
        "id": "MAT301F_2024-25_Q47",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q47.png",
        "question": "47. The function F: IR2 x I RZ —i IR is a bilinear form on IR2 if az). (br. b2)) is : (A) albi + bez (B) azb2 + bl",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A bilinear form $F : \\mathbb{R}^2 \\times \\mathbb{R}^2 \\to \\mathbb{R}$ must be linear in each argument separately (in particular, $F(0, y) = F(x, 0) = 0$). Only $a_1 b_1$ is linear in both $(a_1, a_2)$ and $(b_1, b_2)$ (represented by $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$); (A) and (B) fail $F(0, y) = 0$, while (D) is quadratic in $(a_1, a_2)$ and fails $F(x, 0) = 0$."
      },
      {
        "id": "MAT301F_2024-25_Q48",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q48.png",
        "question": "47. The function F: IR2 x I RZ —i IR is a bilinear form on IR2 if az). (br. b2)) is : (A) albi + bez (B) azb2 + bl",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Writing the quadratic form $Q(t_1, t_2, t_3) = t^T A t$ with symmetric matrix $A = (a_{ij})$ gives diagonal entries $a_{11} = 2$, $a_{22} = 7$, $a_{33} = 2$ and off-diagonal entries $a_{12} = a_{21} = 12/2 = 6$, $a_{13} = a_{31} = 0$, and $a_{23} = a_{32} = -4/2 = -2$. Thus $A = \\begin{pmatrix} 2 & 6 & 0 \\\\ 6 & 7 & -2 \\\\ 0 & -2 & 2 \\end{pmatrix}$."
      },
      {
        "id": "MAT301F_2024-25_Q49",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q49.png",
        "question": "0 -01) (A) 1 01)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Relative to the standard ordered basis $\\{e_1, e_2\\} = \\{(1,0), (0,1)\\}$, the $(i,j)$-entry of the matrix of $f$ is $f(e_i, e_j)$. Evaluating gives $f(e_1, e_1) = 0$, $f(e_1, e_2) = 1$, $f(e_2, e_1) = 1$, and $f(e_2, e_2) = 0$, yielding $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
      },
      {
        "id": "MAT301F_2024-25_Q50",
        "year": "2024-25",
        "course_code": "MAT301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2024-25/Q50.png",
        "question": "bilinear form defined by f ((at. az), (blb2)) atb2 + azbl. Then matrix of f relative to standard basis oflR2 is : 0",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The change of coordinate matrix $Q = [I_{\\mathbb{R}^2}]_{\\beta'}^{\\beta}$ converting $\\beta'$-coordinates into $\\beta$-coordinates ($[v]_\\beta = Q[v]_{\\beta'}$) has as its columns the coordinate vectors of the basis elements of $\\beta'$ relative to $\\beta$: $[(1,0)]_\\beta = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ and $[(1,1)]_\\beta = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, giving $Q = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. Note that the inverse matrix $Q^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$ is not among the choices, while (D) is $Q^T$."
      }
    ]
  },
  "MAT301F_2025-26": {
    "id": "MAT301F_2025-26",
    "name": "MAT301F: Ring Theory & Linear Algebra (2025-26)",
    "course_code": "MAT301F",
    "course_title": "Ring Theory & Linear Algebra",
    "subject": "Mathematics",
    "year": "2025-26",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/vtPakqCDVsw?si=r47XJSuNFpQkeMvp",
        "yt_id": "vtPakqCDVsw"
      }
    ],
    "questions": [
      {
        "id": "MAT301F_2025-26_Q1",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q01.png",
        "question": "1. Which of the following is not a basis of $\\mathbb{R}^3$ :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In $\\mathbb{R}^3$, a set of three vectors forms a basis if and only if the vectors are linearly independent (equivalently, the matrix they form has nonzero determinant). In (B), $(3,2,0) = 1(1,0,0) + 2(1,1,0)$ (and all three vectors have third coordinate $0$, giving determinant $0$), so the set is linearly dependent and fails to span $\\mathbb{R}^3$, whereas the matrices for (A), (C), and (D) have determinants $1$, $12$, and $6$ respectively."
      },
      {
        "id": "MAT301F_2025-26_Q2",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q02.png",
        "question": "2. Let S be a linearly independent 2. subset of a vector space V. If v e V be such that veS.Then :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "While (B) is mathematically true (for linearly independent $S$ and $v \\in V \\setminus S$, $S \\cup \\{v\\}$ is linearly dependent iff $v \\in \\operatorname{span}(S)$), option (C) is cut off after \"$v \\notin \\operatorname{span}(s)$, then $S \\cup \\{v\\}$ is\" and option (D) is completely absent in both English and Hindi of `Q02.png` (and absent from `Q03.png`). Because (C) could end with \"linearly independent\" (also true) and (D) could be \"Both (B) and (C)\" or another combining/contradicting option, missing essential text in both languages makes a unique answer impossible."
      },
      {
        "id": "MAT301F_2025-26_Q3",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q03.png",
        "question": "3. If Sl and S2 are subsets of a vector space V. Then which of the following is a z correct statement :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Every element of $\\operatorname{span}(S_1) + \\operatorname{span}(S_2)$ is a sum of linear combinations from $S_1$ and from $S_2$, hence lies in $\\operatorname{span}(S_1 \\cup S_2)$, and conversely any finite linear combination of elements of $S_1 \\cup S_2$ splits into a vector in $\\operatorname{span}(S_1)$ plus a vector in $\\operatorname{span}(S_2)$. Thus $\\operatorname{span}(S_1) + \\operatorname{span}(S_2) = \\operatorname{span}(S_1 \\cup S_2)$ always holds, whereas (A), (C), and (D) fail for $S_1 = \\{(1,0)\\}$ and $S_2 = \\{(0,1)\\}$ in $\\mathbb{R}^2$."
      },
      {
        "id": "MAT301F_2025-26_Q4",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q04.png",
        "question": "4. span (SD + span(S2) Let B and B' be two bases of a vector space V. Consider the following statements :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the Dimension Theorem, any two bases $B$ and $B'$ of a vector space $V$ have the same cardinality (number of elements), so (i) is true. However, $B \\cup B'$ is generally linearly dependent whenever $B \\neq B'$ (for example, $B = \\{1\\}$ and $B' = \\{2\\}$ in $V = \\mathbb{R}$, where $B \\cup B' = \\{1, 2\\}$ is dependent), so (ii) is false."
      },
      {
        "id": "MAT301F_2025-26_Q5",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q05.png",
        "question": "5. Which of the following is a one dimensional subspace of $\\mathbb{R}^2$ :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A subspace of $\\mathbb{R}^2$ must first be a subset of $\\mathbb{R}^2$ containing the zero vector $(0,0)$. Option (A) $\\mathbb{R}$ is not a subset of $\\mathbb{R}^2$ (only isomorphic to one), and option (C) $\\{(x,y) \\in \\mathbb{R}^2 \\mid \\frac{y}{x} = 1\\}$ excludes $(0,0)$ because $\\frac{0}{0}$ is undefined (division by $x=0$ is invalid), whereas (B) $\\{(x,0) \\mid x \\in \\mathbb{R}\\}$ is a 1-dimensional subspace of $\\mathbb{R}^2$ spanned by $(1,0)$."
      },
      {
        "id": "MAT301F_2025-26_Q6",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q06.png",
        "question": "6. Consider the vector space $M_n(\\mathbb{R})$ of all square matrices of order $n$. Let $W_1$ and $W_2$ be subspaces of symmetric and skew symmetric matrices in $M_n(\\mathbb{R})$. Then which of the following is correct :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For $M_n(\\mathbb{R})$, symmetric matrices ($A^T = A$) have $n$ independent diagonal entries and $\\frac{n(n-1)}{2}$ independent upper-triangular entries, giving $\\dim(W_1) = \\frac{n(n+1)}{2}$, while skew-symmetric matrices ($A^T = -A$) have zero diagonal and $\\frac{n(n-1)}{2}$ independent upper-triangular entries, giving $\\dim(W_2) = \\frac{n(n-1)}{2}$. Since $\\operatorname{char}(\\mathbb{R}) \\neq 2$, every matrix uniquely decomposes as $\\frac{1}{2}(A+A^T) + \\frac{1}{2}(A-A^T)$ with $W_1 \\cap W_2 = \\{0\\}$, so $W_1 \\oplus W_2 = M_n(\\mathbb{R})$ and all of (A), (B), and (C) hold."
      },
      {
        "id": "MAT301F_2025-26_Q7",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q07.png",
        "question": "7. Which of the following statement is correct : 7. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In $M_{2 \\times 2}(\\mathbb{C})$ as a vector space over $\\mathbb{C}$, $\\begin{pmatrix} 0 & 0 \\\\ 0 & i \\end{pmatrix} = i \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$ with $i \\in \\mathbb{C}$, so the two matrices are linearly dependent, making (A) true. Option (B) is false because the set contains the zero vector $0$; (C) is false because $(1,1,0) + (0,1,1) + (1,0,1) = (0,0,0)$ in $\\mathbb{Z}_2^3$ over $\\mathbb{Z}_2$; and (D) is false because $\\{x, x^2, \\dots, x^n\\}$ is linearly independent in $P_n(\\mathbb{R})$."
      },
      {
        "id": "MAT301F_2025-26_Q8",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q08.png",
        "question": "7. Which of the following statement is correct : 7. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The subspace $W$ is the kernel of the surjective linear functional $\\phi : \\mathbb{R}^5 \\to \\mathbb{R}$ given by $\\phi(a_1, a_2, a_3, a_4, a_5) = a_1 - a_2$, so by the First Isomorphism Theorem (or Rank-Nullity), $\\dim(W) = 4$ and $\\dim(\\mathbb{R}^5/W) = \\dim(\\mathbb{R}^5) - \\dim(W) = 5 - 4 = 1$."
      },
      {
        "id": "MAT301F_2025-26_Q9",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q09.png",
        "question": "9. Consider statements the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Under the standard convention (confirmed by $x^n \\in P_n(\\mathbb{R})$ in Q7), $P_3(\\mathbb{Z}_3)$ is the space of polynomials of degree $\\le 3$ over $\\mathbb{Z}_3$, which has basis $\\{1, x, x^2, x^3\\}$ and dimension $4$, while $\\dim(M_{3 \\times 3}(\\mathbb{Z}_3)) = 9$; hence $\\dim \\mathcal{L}(P_3(\\mathbb{Z}_3), M_{3 \\times 3}(\\mathbb{Z}_3)) = 4 \\times 9 = 36 \\neq 27$, so (i) is false. Meanwhile $\\dim \\mathcal{L}(\\mathbb{Z}_3^3, \\mathbb{Z}_3^3) = 3 \\times 3 = 9$, so (ii) is true."
      },
      {
        "id": "MAT301F_2025-26_Q10",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q10.png",
        "question": "10. 9432 If T: is defined by x4,x5) Then rank (T) and nullity(T) respectively are :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Setting $T(x_1, x_2, x_3, x_4, x_5) = (x_1, x_2, x_3 - x_4, x_5) = (0,0,0,0)$ yields $x_1 = x_2 = x_5 = 0$ and $x_3 = x_4$, so $\\ker(T) = \\operatorname{span}\\{(0,0,1,1,0)\\}$ and $\\operatorname{nullity}(T) = 1$. By the Rank-Nullity Theorem, $\\operatorname{rank}(T) = \\dim(\\mathbb{R}^5) - \\operatorname{nullity}(T) = 5 - 1 = 4$ (and $T$ is surjective onto $\\mathbb{R}^4$), so $\\operatorname{rank}(T)$ and $\\operatorname{nullity}(T)$ are $4, 1$ respectively."
      },
      {
        "id": "MAT301F_2025-26_Q11",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q11.png",
        "question": "11. 12. Let -9 be defined by T (ax + b) = (a, b). Then matrix of T relative to standard",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "With the standard ordered basis $\\beta = \\{1, x\\}$ of $P_1(\\mathbb{R})$ and $\\gamma = \\{(1,0), (0,1)\\}$ of $\\mathbb{R}^2$, we have $T(1) = T(0\\cdot x + 1) = (0,1)$ and $T(x) = T(1\\cdot x + 0) = (1,0)$. Placing $[T(1)]_\\gamma$ and $[T(x)]_\\gamma$ as columns gives $[T]_\\beta^\\gamma = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
      },
      {
        "id": "MAT301F_2025-26_Q12",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q12.png",
        "question": "C (D) 1 12. 13.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For any linear transformation $T: \\mathbb{R}^{2025} \\to \\mathbb{R}^{2024}$, $\\operatorname{rank}(T) \\le \\dim(\\mathbb{R}^{2024}) = 2024$. By the Rank-Nullity Theorem, $\\operatorname{nullity}(T) = 2025 - \\operatorname{rank}(T) \\ge 1 > 0$, so $T$ can never be one-one, yielding $0$ such transformations."
      },
      {
        "id": "MAT301F_2025-26_Q13",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q13.png",
        "question": "C (D) 1 12. 13.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For $f(x) = a + bx + cx^2 \\in P_2(\\mathbb{R})$, $T(f(x)) = \\begin{pmatrix} -b-3c & 0 \\\\ 0 & a \\end{pmatrix} = (-b-3c)E_{11} + aE_{22}$. Since $-b-3c$ and $a$ vary independently over $\\mathbb{R}$, the image is spanned by the two linearly independent matrices $E_{11}$ and $E_{22}$, so $\\operatorname{rank}(T) = 2$."
      },
      {
        "id": "MAT301F_2025-26_Q14",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q14.png",
        "question": "14. Let •r:R2-.R3 be a transformation such that = and T (2,2) = Then",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $(2,2) = 2(1,1)$, linearity of $T$ requires $T(2,2) = 2T(1,1) = 2(1,0,2) = (2,0,4)$. Because the given value $T(2,2) = (1,-1,4) \\neq (2,0,4)$ violates linearity, no such linear transformation $T$ exists."
      },
      {
        "id": "MAT301F_2025-26_Q15",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q15.png",
        "question": "15. 16. -E(D) Such T does not exist Let T: -9 M2x2(R) be defined by T(X) = AX, where",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since $T$ is a linear operator from $M_{2\\times 2}(\\mathbb{R})$ to $M_{2\\times 2}(\\mathbb{R})$ and $\\dim(M_{2\\times 2}(\\mathbb{R})) = 2 \\times 2 = 4$, the matrix representation of $T$ relative to any basis has order $4 \\times 4$."
      },
      {
        "id": "MAT301F_2025-26_Q16",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q16.png",
        "question": "15. 16. Such T does not exist Let T: -9 M2x2(R) be defined by T(X) = AX, where",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $\\dim_{\\mathbb{R}}(\\mathbb{C}) = 2$, we have $\\dim \\mathbb{C}^6(\\mathbb{R}) = 6 \\times 2 = 12$. Meanwhile $\\dim \\mathbb{R}^2(\\mathbb{R}) = 2 \\neq 3$, $\\dim \\mathbb{R}^2(\\mathbb{Q}) = \\infty \\neq 4$, and $\\dim \\mathbb{C}^4(\\mathbb{C}) = 4 \\neq 8$."
      },
      {
        "id": "MAT301F_2025-26_Q17",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q17.png",
        "question": "17. Let be a transformation such that = and Then is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since $\\{(1,0,0), (0,1,0), (0,0,1)\\}$ is a basis of $\\mathbb{R}^3$, $T$ exists uniquely and by linearity $T(1,2,3) = 1\\,T(1,0,0) + 2\\,T(0,1,0) + 3\\,T(0,0,1) = (1,0,2) + (0,2,0) + (0,6,0) = (1,8,2)$."
      },
      {
        "id": "MAT301F_2025-26_Q18",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q18.png",
        "question": "17. Let be a transformation such that = and Then is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Because $W_1 \\cap W_2$ is a subspace of $W_2$, its dimension cannot exceed that of $W_2$, so $\\dim(W_1 \\cap W_2) \\le \\dim(W_2)$ always holds. Options (A)–(C) fail in general since $\\dim(W_1+W_2) = \\dim(W_1)+\\dim(W_2)-\\dim(W_1\\cap W_2) \\le \\dim(W_1)+\\dim(W_2)$, $\\dim(W_1\\cap W_2) \\le \\dim(W_1)$, and $\\dim(W_1+W_2) \\ge \\dim(W_1)$."
      },
      {
        "id": "MAT301F_2025-26_Q19",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q19.png",
        "question": "18. 19. (D) No such T exists Let WI and VV2 be finite dimensional subspaces of a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Two finite-dimensional vector spaces are isomorphic if and only if they share the same scalar field and have the same dimension. Options (A) ($\\mathbb{R}$ vs $\\mathbb{Z}_3$) and (C) ($\\mathbb{Z}_2$ vs $\\mathbb{Q}$) are over different fields; (B) compares dimensions $4$ and $9$; and (D) compares $P_2(\\mathbb{Z}_2)$ (dimension $3$, $8$ elements) with $M_{2\\times 2}(\\mathbb{Z}_2)$ (dimension $4$, $16$ elements). None of (A)–(D) is isomorphic."
      },
      {
        "id": "MAT301F_2025-26_Q20",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q20.png",
        "question": "20. 21. Let T: R3 -+ R3 be a •linear 1 03 transformation with 0 2 3",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The matrix representation $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 2 & 3 \\\\ 0 & 0 & 3 \\end{pmatrix}$ is upper triangular with $3$ distinct eigenvalues $1, 2, 3 \\in \\mathbb{R}$, so $T$ is diagonalizable. Furthermore $\\det(A) = 6 \\neq 0$, so $T$ is nonsingular with $\\operatorname{rank}(T) = 3$ and $\\operatorname{nullity}(T) = 0$."
      },
      {
        "id": "MAT301F_2025-26_Q21",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q21.png",
        "question": "(C) (D) For rank(T) = 1 nullity(T) = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The standard Hermitian inner product on $\\mathbb{C}^2$ is $\\langle z, w \\rangle = a_1\\bar{b}_1 + a_2\\bar{b}_2$, which satisfies linearity in the first argument, conjugate symmetry ($\\langle z, w \\rangle = \\overline{\\langle w, z \\rangle}$), and positive definiteness ($\\langle z, z \\rangle = |a_1|^2 + |a_2|^2 \\ge 0$, equal to $0$ iff $z=0$). Options (A) and (B) fail both conjugate symmetry and positive definiteness, while (C) fails positive definiteness since for $z = (1, -1)$, $a_1\\bar{a}_2 + a_2\\bar{a}_1 = -2 < 0$."
      },
      {
        "id": "MAT301F_2025-26_Q22",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q22.png",
        "question": "(C) (D) For rank(T) = 1 nullity(T) = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a quadratic form $Q(x_1, x_2, x_3) = \\sum_{i,j=1}^3 a_{ij} x_i x_j$, the symmetric matrix $A = (a_{ij})$ has diagonal entries $a_{ii}$ equal to the coefficients of $x_i^2$ ($a_{11}=2, a_{22}=5, a_{33}=2$) and off-diagonal entries $a_{ij} = a_{ji}$ equal to half the coefficient of $x_i x_j$ ($a_{12}=a_{21}=3$, $a_{13}=a_{31}=0$, $a_{23}=a_{32}=-4$). This uniquely matches option (C)."
      },
      {
        "id": "MAT301F_2025-26_Q23",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q23.png",
        "question": "23. Letß = ((1,0), (1,1)) be a basis oflR2. Then dual basis ofß,ß• = {f1,f2) is given by : (C) fl(x.y) =x+y 23. ((1,0),",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The dual basis $\\beta^* = \\{f_1, f_2\\}$ of $\\beta = \\{v_1, v_2\\}$ with $v_1 = (1, 0)$ and $v_2 = (1, 1)$ is uniquely determined by $f_i(v_j) = \\delta_{ij}$. Since any $(x, y) \\in \\mathbb{R}^2$ decomposes as $(x, y) = (x - y)(1, 0) + y(1, 1)$, we obtain $f_1(x, y) = x - y$ and $f_2(x, y) = y$."
      },
      {
        "id": "MAT301F_2025-26_Q24",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q24.png",
        "question": "23. Letß = ((1,0), (1,1)) be a basis oflR2. Then dual basis ofß,ß• = {f1,f2) is given by : (C) fl(x.y) =x+y 23. ((1,0),",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Because $x$ and $y$ are orthogonal, $\\langle x, y \\rangle = \\langle y, x \\rangle = 0$, so $\\|x - y\\|^2 = \\langle x - y, x - y \\rangle = \\|x\\|^2 - \\langle x, y \\rangle - \\langle y, x \\rangle + \\|y\\|^2 = \\|x\\|^2 + \\|y\\|^2$. Option (C) omits the factor of $2$ required by the parallelogram law $\\|x + y\\|^2 + \\|x - y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$."
      },
      {
        "id": "MAT301F_2025-26_Q25",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q25.png",
        "question": "(D) + + y 112 = lixi12 - Ilyi12 An orthonormal basis for IR3 is : Ilx112 + lly112 (D) Ilx + y112 + Ilx y112 ¯",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Under the standard Euclidean inner product on $\\mathbb{R}^3$, none of (A)-(D) is an orthonormal basis: in (A), $(1, 0, 0) \\cdot \\frac{1}{\\sqrt{3}}(1, 1, 1) = \\frac{1}{\\sqrt{3}} \\neq 0$; in (B), $(0, 1, 0) \\cdot \\left(\\frac{1}{\\sqrt{3}}, \\frac{-1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right) = -\\frac{1}{\\sqrt{3}} \\neq 0$; in (C), $(0, 1, 1) \\cdot (0, 1, 0) = 1 \\neq 0$ and $\\|(0, 1, 1)\\| = \\sqrt{2} \\neq 1$; and in (D), the vectors are orthogonal but $\\|(0, 1, 1)\\| = \\|(0, 1, -1)\\| = \\sqrt{2} \\neq 1$. Since no valid option exists, MTA is warranted."
      },
      {
        "id": "MAT301F_2025-26_Q26",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q26.png",
        "question": "26. Let D be an integral domain and f(x),g(x) be two non-zero polynomials in the polynomial ring D [x).",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $D$ is an integral domain (has no zero divisors) and $f(x), g(x) \\in D[x]$ are nonzero, the product of their nonzero leading coefficients is nonzero. Therefore, the leading term of $f(x)g(x)$ has degree $\\deg f(x) + \\deg g(x)$, so $\\deg[f(x)g(x)] = \\deg f(x) + \\deg g(x)$."
      },
      {
        "id": "MAT301F_2025-26_Q27",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q27.png",
        "question": "27. 94 Consider statements the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If $R$ is commutative, termwise coefficients in the polynomial product commute, so $f(x)g(x) = g(x)f(x)$ for all $f, g \\in R[x]$ and (i) is true. If $R$ has a unity $1_R$, then the constant polynomial $1_R \\in R[x]$ acts as the multiplicative identity of $R[x]$, so (ii) is also true."
      },
      {
        "id": "MAT301F_2025-26_Q28",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q28.png",
        "question": "28. Consider the statements : following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Applying Eisenstein's criterion with prime $p = 2$ to $x^4 - 4x^3 + 8x^2 + 2 \\in \\mathbb{Z}[x]$ ($2 \\nmid 1$, $2 \\mid -4, 8, 0, 2$, and $2^2 \\nmid 2$) shows it is irreducible over $\\mathbb{Q}$ by Gauss's lemma, so (i) is true. In $\\mathbb{Z}[x]$, $f(x) = x^2 - 4 = (x - 2)(x + 2)$ factors into two non-unit polynomials of degree $1$, so it is reducible over $\\mathbb{Z}$ and (ii) is true."
      },
      {
        "id": "MAT301F_2025-26_Q29",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q29.png",
        "question": "29. uotn (1) and (11) are talse Consider the following statements: (i) If F is a field then the polynomial ring FIX] is a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For any field $F$, $F[x]$ is a Euclidean domain (under polynomial degree) and hence a principal ideal domain, making (i) true. Since $\\mathbb{R}$ is a field, $\\mathbb{R}[x]$ is a principal ideal domain as a direct special case of (i), making (ii) true."
      },
      {
        "id": "MAT301F_2025-26_Q30",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q30.png",
        "question": "30. Consider statement: the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Evaluating polynomials at $0$ gives $\\mathbb{Z}[x]/\\langle x \\rangle \\cong \\mathbb{Z}$, which is an integral domain but not a field (for instance, $\\langle x \\rangle \\subsetneq \\langle 2, x \\rangle \\subsetneq \\mathbb{Z}[x]$), so $\\langle x \\rangle$ is not maximal in $\\mathbb{Z}[x]$ and (i) is false. By contrast, $\\mathbb{R}[x]/\\langle x \\rangle \\cong \\mathbb{R}$ is a field, so $\\langle x \\rangle$ is maximal in $\\mathbb{R}[x]$ and (ii) is true."
      },
      {
        "id": "MAT301F_2025-26_Q31",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q31.png",
        "question": "31. (D) Both (1) ana (11) ar Here Z is the set of all integers and IR is the set of all real numbers.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The characteristic of a ring with unity is the smallest positive integer $n$ such that $n \\cdot 1 = 0$. In $(I_4, +_4, \\cdot_4) = \\mathbb{Z}_4$, the additive order of $1$ is $4$ since $1 \\not\\equiv 0$, $2 \\not\\equiv 0$, $3 \\not\\equiv 0$, and $4 \\cdot 1 \\equiv 0 \\pmod{4}$ (and $4a \\equiv 0 \\pmod{4}$ for every $a \\in I_4$)."
      },
      {
        "id": "MAT301F_2025-26_Q32",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q32.png",
        "question": "32. Einstein's criterion is related to: 32. : 33. (ICA) Irreducibility of polynomials (B) Reducibility ofpolynomials",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Eisenstein's criterion provides a sufficient condition for a polynomial in $\\mathbb{Z}[x]$ (or $D[x]$ for a UFD $D$) to be irreducible over $\\mathbb{Q}$ (respectively over the field of fractions of $D$): if a prime $p$ divides all coefficients except the leading coefficient and $p^2$ does not divide the constant term, the polynomial is irreducible."
      },
      {
        "id": "MAT301F_2025-26_Q33",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q33.png",
        "question": "32. Einstein's criterion is related to: 32. : 33. (ICA) Irreducibility of polynomials (B) Reducibility ofpolynomials",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the Remainder Theorem, the remainder when $f(x) = x^5 + 2x^2 - x + 4$ is divided by $x + 2$ is $f(-2) = (-2)^5 + 2(-2)^2 - (-2) + 4 = -32 + 8 + 2 + 4 = -18$."
      },
      {
        "id": "MAT301F_2025-26_Q34",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q34.png",
        "question": "(B) (C) (D) Reducibility of polynornials Eigen values of matrices",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A non-zero polynomial in $\\mathbb{Z}[x]$ is primitive if the greatest common divisor of its coefficients is $1$. Here $\\gcd(1, -3, 5) = 1$, whereas $3x^2 + 15$, $4x^2 + 6x + 2$, and $2x^2 + 4x + 8$ have coefficient gcds $3$, $2$, and $2$ respectively."
      },
      {
        "id": "MAT301F_2025-26_Q35",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q35.png",
        "question": "(C) 12 (D) — 12 34. Which of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For any two ideals $S_1, S_2$ of a ring $R$, their sum $S_1 + S_2 = \\{s_1 + s_2 : s_1 \\in S_1, s_2 \\in S_2\\}$ is closed under subtraction and absorbs left and right multiplication by elements of $R$, so it is always an ideal of $R$. By contrast, $S_1 \\cap S_2$ is always an ideal (making (C) false), and $S_1 \\cup S_2$ is an ideal only when one ideal contains the other."
      },
      {
        "id": "MAT301F_2025-26_Q36",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q36.png",
        "question": "Let be the polynomials over Then f(x) e F[xl if: set of all",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "An element $f(x) \\in F[x]$ is a unit iff it is a non-zero constant polynomial ($c \\in F \\setminus \\{0\\}$). Option (A) omits the essential 'non-zero' hypothesis (making it false for the constant polynomial $f(x) = 0$), (B) and (C) are false, and (D) $f(x) = 1\\ \\forall x \\in F$ fails over finite fields (e.g., $f(x) = x^2 + x + 1 \\in \\mathbb{F}_2[x]$ evaluates to $1$ for every $x \\in \\mathbb{F}_2$ without being a unit) and otherwise only specifies unity rather than general units; since no 'None of these' option exists, no option is strictly valid."
      },
      {
        "id": "MAT301F_2025-26_Q37",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q37.png",
        "question": "(D) IVx e 37. 38. (C) f (x) is a zero polynomial",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Under the standard definition, an integral domain is a commutative ring with unity ($1 \\neq 0$) and without zero divisors. Hence all three conditions (A), (B), and (C) hold, making (D) All of the above correct."
      },
      {
        "id": "MAT301F_2025-26_Q38",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q38.png",
        "question": "(D) IVx e 37. 38. (C) f (x) is a zero polynomial",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In the quotient ring $R/S$ of a ring $R$ by an ideal $S$, coset addition is defined by $(a + S) + (b + S) = (a + b) + S = a + b + S$ and coset multiplication by $(a + S)(b + S) = ab + S$. Thus (B) holds (with lowercase $s$ printed for $S$), while (A) and (C) are false."
      },
      {
        "id": "MAT301F_2025-26_Q39",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q39.png",
        "question": "39. 40. A mapping f from ring R to ring R' is homomorphism and a, b e R, then :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By definition, a map $f : R \\to R'$ between rings is a ring homomorphism if $f(a + b) = f(a) + f(b)$ and $f(ab) = f(a)f(b)$ for all $a, b \\in R$. A homomorphism need not be one-to-one, so (D) Both (A) and (B) are correct is the right choice."
      },
      {
        "id": "MAT301F_2025-26_Q40",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q40.png",
        "question": "39. 40. A mapping f from ring R to ring R' is homomorphism and a, b e R, then :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Let $F$ be a field (so $0 \\neq 1$). If $I$ is a non-zero ideal of $F$, choosing $0 \\neq a \\in I$ gives $1 = a a^{-1} \\in I$ and hence $I = F$; therefore $F$ has exactly $2$ ideals, namely $\\{0\\}$ and $F$."
      },
      {
        "id": "MAT301F_2025-26_Q41",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q41.png",
        "question": "(C) f is one-one (D) Both (A) and (B) are correct Number of ideals a field has : (D) (A) 3fr( t 40.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Every finite integral domain $D$ is a field: for any nonzero $a \\in D$, left multiplication $x \\mapsto ax$ is injective (by the cancellation law in an integral domain) and therefore surjective on the finite set $D$, guaranteeing a multiplicative inverse for $a$. Both $\\mathbb{Z}$ and $\\mathbb{Q}[x]$ are infinite integral domains that are not fields, so (A) and (B) are false."
      },
      {
        "id": "MAT301F_2025-26_Q42",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q42.png",
        "question": "41. 2. Which of the following is correct (A) Every integral domain is a field",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If $a \\neq 0$ is a zero divisor in a commutative ring $R$ and $b \\in R$ satisfies $ab = 0$, then $b$ can be $0$ (since $a \\cdot 0 = 0$ holds in every ring) or $b$ can be non-zero (by the definition of zero divisor, there exists $b \\neq 0$ with $ab = 0$). For instance, in $R = \\mathbb{Z}_6$ with $a = 2$, both $b = 0$ and $b = 3$ satisfy $ab = 0$, refuting (A) and (B)."
      },
      {
        "id": "MAT301F_2025-26_Q43",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q43.png",
        "question": "43. 44. Let R be a ring and a, b e R then (a + is : (A) a2 + b2 + 2ab",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In an arbitrary ring $R$ (not necessarily commutative), distributivity gives $(a+b)^2 = (a+b)(a+b) = a^2 + ab + ba + b^2 = a^2 + b^2 + ab + ba$. Since $ab$ need not equal $ba$ (e.g., in $M_2(\\mathbb{Z})$), (A) and (B) do not hold in general."
      },
      {
        "id": "MAT301F_2025-26_Q44",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q44.png",
        "question": "43. 44. Let R be a ring and a, b e R then (a + is : (A) a2 + b2 + 2ab",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The structures $(\\mathbb{Q}, +, \\cdot)$, $(\\mathbb{R}, +, \\cdot)$, and $(\\mathbb{C}, +, \\cdot)$ are fields and hence integral domains. However, $(\\mathbb{N}, +, \\cdot)$ fails to even form a group under addition (lacking additive inverses, and $0$ if $\\mathbb{N}=\\{1,2,\\dots\\}$), so it is not a ring and thus not an integral domain."
      },
      {
        "id": "MAT301F_2025-26_Q45",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q45.png",
        "question": "44. 45. (C) a2 + b2 + ab + ba (D) All are correct Which of the following is not an",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By the Remainder Theorem over a field $F$, dividing $f(x) \\in F[x]$ by $(x - a)$ (for $a \\in F$) yields $f(x) = q(x)(x - a) + r$ where $r \\in F$ has degree $< 1$ (or $r = 0$). Evaluating at $x = a$ gives $r = f(a)$."
      },
      {
        "id": "MAT301F_2025-26_Q46",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q46.png",
        "question": "45. 46. (C) If a polynomial f (x) E F[xl is divided by (x — a), then the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By definition in ring theory, a subring $S$ of a ring $R$ is called a (two-sided) ideal of $R$ if it is both a left ideal ($rs \\in S$ for all $r \\in R, s \\in S$) and a right ideal ($sr \\in S$ for all $r \\in R, s \\in S$)."
      },
      {
        "id": "MAT301F_2025-26_Q47",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q47.png",
        "question": "47. Consider statements : the following",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For any prime $p$, the $p$-th cyclotomic polynomial $\\Phi_p(x) = x^{p-1} + x^{p-2} + \\dots + x + 1$ satisfies $\\Phi_p(y+1) = \\frac{(y+1)^p - 1}{y} = \\sum_{k=1}^p \\binom{p}{k} y^{k-1}$, which is irreducible over $\\mathbb{Q}$ by Eisenstein's Criterion at prime $p$ (and Gauss's Lemma), so (i) is true. Taking $p = 5$ shows $x^4 + x^3 + x^2 + x + 1$ is also irreducible over $\\mathbb{Q}$, so (ii) is true as well."
      },
      {
        "id": "MAT301F_2025-26_Q48",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q48.png",
        "question": "(B) (C) (D) Only (ii) is true Both (i) and (ii) are true",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A polynomial is monic if the coefficient of its highest-degree term (leading coefficient) is $1$. Among the choices, only $x^3 + x^2 + 1$ has leading coefficient $1$ (the others have leading coefficients $2$, $3$, and $5$)."
      },
      {
        "id": "MAT301F_2025-26_Q49",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q49.png",
        "question": "49. 50. Choose the correct statement : 49. _ (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In $\\mathbb{Z}[i]$, an element $a + bi$ is a unit if and only if its norm $N(a + bi) = a^2 + b^2 = 1$, so the units are $\\pm 1, \\pm i$. Since $N(i) = 1$ (with $i(-i) = 1$) while $N(2 \\pm i) = 5$ and $N(2) = 4$, only $i$ is a unit."
      },
      {
        "id": "MAT301F_2025-26_Q50",
        "year": "2025-26",
        "course_code": "MAT301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT301F/2025-26/Q50.png",
        "question": "50. Choose the correct statement : 50. (C) is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In the PID $\\mathbb{Z}[i]$, $N(2 + i) = 2^2 + 1^2 = 5$ is prime, so $2 + i$ is irreducible and generates a maximal ideal $\\langle 2 + i \\rangle$. Hence $\\mathbb{Z}[i]/\\langle 2 + i \\rangle$ is a field, and since $i \\equiv -2$ and $5 = (2+i)(2-i) \\equiv 0 \\pmod{\\langle 2+i \\rangle}$ (with $\\langle 2+i \\rangle \\cap \\mathbb{Z} = 5\\mathbb{Z}$), $\\mathbb{Z}[i]/\\langle 2+i \\rangle \\cong \\mathbb{Z}_5$, a field with $5$ elements."
      }
    ]
  },
  "MAT302F_2023-24": {
    "id": "MAT302F_2023-24",
    "name": "MAT302F: Tensor Analysis (2023-24)",
    "course_code": "MAT302F",
    "course_title": "Tensor Analysis",
    "subject": "Mathematics",
    "year": "2023-24",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/5WT-EHUHqwU?si=N3fqcVGZlR9VBGG1",
        "yt_id": "5WT-EHUHqwU"
      }
    ],
    "questions": [
      {
        "id": "MAT302F_2023-24_Q1",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q01.png",
        "question": "nol 37 For nai space which correct ? (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In elementary B.Sc. tensor analysis/physics textbook shorthand, scalars (rank $0$) are characterized by magnitude alone, vectors (rank $1$) by magnitude and one direction, and higher-rank tensors (rank $\\ge 2$) by magnitude associated with two or more directions/orientations (e.g., stress or moment of inertia). Strictly speaking in differential geometry, a tensor is defined by its multilinear transformation law and includes rank-$0$ scalars and rank-$1$ vectors, but contrasting (A) against (B) (scalar) and (C) (vector) makes (A) the single intended textbook answer."
      },
      {
        "id": "MAT302F_2023-24_Q2",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q02.png",
        "question": ". 1:30 • 50 !mportant Instructions • l. The candidate will WTite his/her only at the places provided for, i.e nn",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In an $n$-dimensional Riemannian space $V_n$, a subspace $V_m$ of dimension $m = n - 1$ (codimension $1$) is by definition a hypersurface of $V_n$ (whereas $m = 1$ gives a curve and $m = 2$ gives a surface). Thus option (C) is uniquely correct."
      },
      {
        "id": "MAT302F_2023-24_Q3",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q03.png",
        "question": "(D) None of these The value of 6! A) k is equal to : 3 4 (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the Einstein summation convention and the definition of the Kronecker delta ($\\delta^i_j = 1$ if $i = j$ and $0$ if $i \\ne j$), summing over the dummy index $j$ yields $\\delta^i_j A^{jk} = \\sum_{j=1}^n \\delta^i_j A^{jk} = A^{ik}$."
      },
      {
        "id": "MAT302F_2023-24_Q4",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q04.png",
        "question": "The value of s; N k is equal to: 3 4 5. (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a rigid body in $3$-dimensional space, the inertia tensor $I_{ij} = \\int \\rho (r^2 \\delta_{ij} - x_i x_j)\\, dV$ relates the angular velocity vector $\\omega^j$ to the angular momentum vector $L_i = I_{ij} \\omega^j$ and transforms with two coordinate indices, so it is a tensor of rank $2$."
      },
      {
        "id": "MAT302F_2023-24_Q5",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q05.png",
        "question": "The value of s; N k is equal to: 3 4 5. (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "The transformation law of a mixed tensor $A_k^{ij}$ of type $(2,1)$ is an equation $\\bar{A}_k^{ij} = \\frac{\\partial \\bar{x}^i}{\\partial x^a} \\frac{\\partial \\bar{x}^j}{\\partial x^b} \\frac{\\partial x^c}{\\partial \\bar{x}^k} A_c^{ab}$. Both (A) and (B) omit the tensor components $\\bar{A}_k^{ij} =$ and $A_c^{ab}$, leaving (B) as only a product of partial derivatives with undefined symbols $a, b, c, \\bar{x}$, which makes (C) (\"None of these\") strictly true as printed while (B) is clearly the truncated intended Jacobian factor."
      },
      {
        "id": "MAT302F_2023-24_Q6",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q06.png",
        "question": "6. 8. If Aij is anti-synuuetcic then the value of A i i is tenso'.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $A_{ij}$ is anti-symmetric, $A_{ij} = -A_{ji}$ for all indices $i, j$. Setting $i = j = 1$ gives $A_{11} = -A_{11}$, so $2A_{11} = 0$ and therefore $A_{11} = 0$ (over $\\mathbb{R}$)."
      },
      {
        "id": "MAT302F_2023-24_Q7",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q07.png",
        "question": "The div of covariant vector A, wilh components, P, z sin cos z with the metric ds2 — - (dP)2 + e2(dØ) + (dz)2 in V 3 is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Taking the outer product of a tensor $A^{i_1 \\dots i_r}_{j_1 \\dots j_s}$ of type $(r, s)$ and a tensor $B^{k_1 \\dots k_p}_{l_1 \\dots l_q}$ of type $(p, q)$ concatenates their contravariant and covariant indices without contraction, yielding a tensor of type $(r + p, s + q)$."
      },
      {
        "id": "MAT302F_2023-24_Q8",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q08.png",
        "question": "6. 8. If Aij is anti-synuuetcic then the value of A i i is tenso'.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The tensor $A^p_r$ has rank $1 + 1 = 2$ and $B^{qs}_t$ has rank $2 + 1 = 3$, so their outer product has rank $2 + 3 = 5$. By the standard definition in tensor calculus, their inner product is formed by taking the outer product followed by one contraction between an upper index of one tensor and a lower index of the other, reducing the rank by $2$ to $5 - 2 = 3$."
      },
      {
        "id": "MAT302F_2023-24_Q9",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q09.png",
        "question": "The inner product of the tensors A;\" and 3? s is tensor ot-rank . 9. The 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Given two covariant vectors $A_i$ and $B_j$ (rank-$1$ covariant tensors), their outer product $C_{ij} = A_i B_j$ transforms as $\\bar{C}_{ab} = \\frac{\\partial x^i}{\\partial \\bar{x}^a}\\frac{\\partial x^j}{\\partial \\bar{x}^b} C_{ij}$, which is a covariant tensor of rank $2$ (not a vector)."
      },
      {
        "id": "MAT302F_2023-24_Q10",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q10.png",
        "question": "Eor cpß• 10 / 13 nor",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Transforming Cartesian coordinates $(x, y, z) = (r\\sin\\theta\\cos\\phi,\\, r\\sin\\theta\\sin\\phi,\\, r\\cos\\theta)$ into spherical polar coordinates $(r, \\theta, \\phi)$ yields $ds^2 = dx^2 + dy^2 + dz^2 = dr^2 + r^2 d\\theta^2 + r^2 \\sin^2\\theta\\, d\\phi^2$, which matches option (B)."
      },
      {
        "id": "MAT302F_2023-24_Q11",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q11.png",
        "question": "11. The metric tensor in cylindrical coordinate is : (A) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In 3D Euclidean space, cylindrical coordinates $(x^1, x^2, x^3) = (r, \\theta, z)$ satisfy $x = r\\cos\\theta$, $y = r\\sin\\theta$, $z = z$, giving the line element $ds^2 = dx^2 + dy^2 + dz^2 = dr^2 + r^2 d\\theta^2 + dz^2$. Therefore the metric tensor is $g_{ij} = \\operatorname{diag}(1, r^2, 1)$, matching option (A)."
      },
      {
        "id": "MAT302F_2023-24_Q12",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q12.png",
        "question": "The distance between points P(xt) and Q(x' + dx'), i — 1, Z. ds = C;\" 12. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In a Riemannian space $V_n$, the infinitesimal arc-length element $ds$ between neighboring points $P(x^i)$ and $Q(x^i + dx^i)$ is given by the fundamental quadratic differential form $ds^2 = g_{ij}\\,dx^i\\,dx^j$. Option (C) equates $ds$ (rather than $ds^2$) to $g_{ij}\\,dx^i\\,dx^j$, while (B) and (D) have invalid doubly-contravariant index contractions."
      },
      {
        "id": "MAT302F_2023-24_Q13",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q13.png",
        "question": "1326 48. If Ai is a covartant is a: vector",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Because the metric tensor is symmetric ($g_{ij} = g_{ji}$) and $g^{ik}$ is its matrix inverse, contracting over the dummy index $i$ yields $g_{ij} g^{ik} = g_{ji} g^{ik} = \\delta_j^k$. Matching the free covariant index $j$ (lower) and contravariant index $k$ (upper) uniquely gives $\\delta_j^k$."
      },
      {
        "id": "MAT302F_2023-24_Q14",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q14.png",
        "question": "The distance between two points P(xt) and Q(x' + dx'), i — 1, 2 12. (A) P(xt) Q(xi + dxi),",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In a Riemannian space with metric tensor $g_{ij}$, the squared magnitude of a contravariant vector $u^i$ is $u^2 = g_{ij} u^i u^j$. Hence its length is $u = \\sqrt{g_{ij} u^i u^j}$, whereas (A) gives the squared length and (B), (C) are covariant vectors rather than scalars."
      },
      {
        "id": "MAT302F_2023-24_Q15",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q15.png",
        "question": "15. A covariant vector is said to be unit vector, if: 16. (A) gii ui uj = O (C) go ui uj = 0",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The squared norm of a covariant vector $u_i$ is obtained via its associated contravariant vector $u^j = g^{ij} u_i$ as $\\|u\\|^2 = u^j u_j = g^{ij} u_i u_j$. A vector is a unit vector iff $\\|u\\|^2 = 1$, i.e., $g^{ij} u_i u_j = 1$."
      },
      {
        "id": "MAT302F_2023-24_Q16",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q16.png",
        "question": "15. A covariant vector is said to be unit vector, if: 16. (A) gii ui uj = O (C) go ui uj = 0",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For $V_2$ with metric matrix $\\begin{pmatrix} e & f \\\\ f & g \\end{pmatrix}$ and determinant denoted $g' = eg - f^2$, the conjugate metric component $g^{11}$ equals the cofactor of $g_{11}$ divided by the determinant, namely $g^{11} = \\frac{g_{22}}{g'} = \\frac{g}{g'}$."
      },
      {
        "id": "MAT302F_2023-24_Q17",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q17.png",
        "question": "(B) 3 gijuiuj=l 16. 17.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "With $g_{11} = 1$, $g_{22} = x^1$, and $g_{12} = 0$, we have $\\sqrt{g} = \\sqrt{x^1}$, $g^{11} = 1$, and $g^{22} = \\frac{1}{x^1}$, so the contravariant components are $A^1 = x^1$ and $A^2 = -x^1$. Thus $\\operatorname{div} A_i = \\frac{1}{\\sqrt{g}} \\frac{\\partial}{\\partial x^i}(\\sqrt{g} A^i) = \\frac{1}{\\sqrt{x^1}}\\frac{\\partial}{\\partial x^1}((x^1)^{3/2}) + \\frac{1}{\\sqrt{x^1}}\\frac{\\partial}{\\partial x^2}(-(x^1)^{3/2}) = \\frac{3}{2} + 0 = \\frac{3}{2}$."
      },
      {
        "id": "MAT302F_2023-24_Q18",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q18.png",
        "question": "C) 17. 18. divAi components x , —(x')2 in vz with line element",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In an $n$-dimensional Riemannian space $V_n$, Christoffel symbols $[ij, k]$ (or $\\left\\{\\begin{matrix} k \\\\ ij \\end{matrix}\\right\\}$) are symmetric in the pair $(i, j)$, which gives $\\frac{n(n+1)}{2}$ independent index pairs. With $n$ independent choices for the third index $k$, the maximum number of independent components is $n \\cdot \\frac{n(n+1)}{2} = \\frac{n^2(n+1)}{2}$."
      },
      {
        "id": "MAT302F_2023-24_Q19",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q19.png",
        "question": "O 19 Which of the following is conect ? 19. 20. 6/13",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By Jacobi's determinant derivative formula, $\\frac{\\partial}{\\partial x^j}(\\log \\sqrt{g}) = \\frac{1}{2}g^{ia}\\frac{\\partial g_{ia}}{\\partial x^j} = \\left\\{\\begin{matrix} i \\\\ ij \\end{matrix}\\right\\}$, so (A) is true (whereas (C) has mismatched free indices $j$ vs $i$). Furthermore, lowering the contravariant index of the second-kind Christoffel symbol gives the first-kind symbol $g_{hk}\\left\\{\\begin{matrix} h \\\\ ij \\end{matrix}\\right\\} = [k, ij]$ (using the convention putting $k$ before the comma, or a transposition of $[ij, k]$), so (B) is also true; hence (D) holds."
      },
      {
        "id": "MAT302F_2023-24_Q20",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q20.png",
        "question": "e-9F¯Which Of the following is conecl ? (B) (D) [k, ijl = ghk Both (A) and (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "From the diagonal metric, $g_{11} = 1$ (so $g^{11} = 1$, $g^{12} = g^{13} = 0$) and $g_{22} = (x^1)^2$. Thus $\\left\\{\\begin{matrix} 1 \\\\ 22 \\end{matrix}\\right\\} = g^{11}[22, 1] = 1 \\cdot \\frac{1}{2}\\left(\\frac{\\partial g_{21}}{\\partial x^2} + \\frac{\\partial g_{21}}{\\partial x^2} - \\frac{\\partial g_{22}}{\\partial x^1}\\right) = -\\frac{1}{2}(2x^1) = -x^1$."
      },
      {
        "id": "MAT302F_2023-24_Q21",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q21.png",
        "question": "21. 22. is a skew-symmetric tensor, then A 'Jk . is equal to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $A^{ijk}$ is skew-symmetric ($A^{ijk} = -A^{jik}$) and the Christoffel symbol of the second kind is symmetric in its lower indices ($\\begin{Bmatrix} l \\\\ ij \\end{Bmatrix} = \\begin{Bmatrix} l \\\\ ji \\end{Bmatrix}$), interchanging the dummy indices $i$ and $j$ yields $A^{ijk} \\begin{Bmatrix} l \\\\ ij \\end{Bmatrix} = A^{jik} \\begin{Bmatrix} l \\\\ ji \\end{Bmatrix} = -A^{ijk} \\begin{Bmatrix} l \\\\ ij \\end{Bmatrix}$, so the contraction vanishes identically ($0$)."
      },
      {
        "id": "MAT302F_2023-24_Q22",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q22.png",
        "question": "21. 22. is a skew-symmetric tensor, then A 'Jk . is equal to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using $\\frac{\\partial g_{ij}}{\\partial x^k} = [ik, j] + [jk, i]$ and $\\begin{Bmatrix} l \\\\ ij \\end{Bmatrix} = g^{lk}[ij, k]$ with non-singular metric $g_{ij}$, all Christoffel symbols vanish identically in a coordinate system if and only if $\\frac{\\partial g_{ij}}{\\partial x^k} = 0$ for all $i,j,k$, i.e., all $g_{ij}$'s are constants."
      },
      {
        "id": "MAT302F_2023-24_Q23",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q23.png",
        "question": "go i.j,k 23. 24. = 0 for i and 1. J. R If",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Here $[i, j, k]$ denotes the Christoffel symbol of the first kind ($[i, jk]$ in this paper's notation, or $[ij, k]$). Since $i, j, k$ are pairwise distinct and $g_{ab} = 0$ for $a \\neq b$, the components $g_{ij}, g_{ik}, g_{jk}$ and all their partial derivatives vanish identically, so $[i, jk] = \\frac{1}{2}\\left(\\frac{\\partial g_{ij}}{\\partial x^k} + \\frac{\\partial g_{ik}}{\\partial x^j} - \\frac{\\partial g_{jk}}{\\partial x^i}\\right) = 0$."
      },
      {
        "id": "MAT302F_2023-24_Q24",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q24.png",
        "question": "go i.j,k 23. 24. = 0 for i and 1. J. R If",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Using the textbook convention $[h, ij]$ where the first index is contracted with the conjugate metric, $\\begin{Bmatrix} k \\\\ ij \\end{Bmatrix} = g^{kh}[h, ij]$ holds by definition (A). Renaming the dummy index $h$ to $t$ gives (B), and renaming $h$ to $l$ together with the symmetry $g^{kl} = g^{lk}$ gives (C), so all three are correct."
      },
      {
        "id": "MAT302F_2023-24_Q25",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q25.png",
        "question": "27. The value of g, J . Is: 27 28.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The printed `[l, jk]` is an obvious single-letter typesetter glitch for `[i, jk]` (the only index balancing free indices $\\{i, j, k\\}$ with `[k, ij]`, and none of the options involve $l$). Expanding $[k, ij] + [i, jk] = \\frac{1}{2}(\\partial_j g_{ki} + \\partial_i g_{kj} - \\partial_k g_{ij}) + \\frac{1}{2}(\\partial_k g_{ij} + \\partial_j g_{ik} - \\partial_i g_{jk})$ gives $\\frac{\\partial g_{ik}}{\\partial x^j}$ by symmetry $g_{kj} = g_{jk}$."
      },
      {
        "id": "MAT302F_2023-24_Q26",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q26.png",
        "question": "27. The value of g, J . Is: 27 28.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Under a general coordinate transformation $x^i \\to \\bar{x}^p$, the transformation formulas for Christoffel symbols of both the first and second kind contain an inhomogeneous second-derivative term $\\frac{\\partial \\bar{x}^r}{\\partial x^k}\\frac{\\partial^2 x^k}{\\partial \\bar{x}^p \\partial \\bar{x}^q}$, so they do not obey the tensor transformation law and are not components of a tensor."
      },
      {
        "id": "MAT302F_2023-24_Q27",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q27.png",
        "question": "27. The value of g, J . Is: 27 28.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Lowering the upper index converts $g_{lj}\\begin{Bmatrix} l \\\\ ik \\end{Bmatrix} + g_{li}\\begin{Bmatrix} l \\\\ jk \\end{Bmatrix}$ to $[j, ik] + [i, jk]$, which simplifies to $\\frac{1}{2}(\\partial_k g_{ij} + \\partial_i g_{jk} - \\partial_j g_{ik}) + \\frac{1}{2}(\\partial_k g_{ji} + \\partial_j g_{ik} - \\partial_i g_{jk}) = \\frac{\\partial g_{ij}}{\\partial x^k}$ (equivalently from Ricci's lemma $g_{ij,k} = 0$)."
      },
      {
        "id": "MAT302F_2023-24_Q28",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q28.png",
        "question": "27. value of go . Og,R (B) Is:",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A tensor of rank $r$ in an $n$-dimensional space has $r$ indices, each independently taking $n$ possible values ($1, \\dots, n$), yielding $n^r$ components in total."
      },
      {
        "id": "MAT302F_2023-24_Q29",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q29.png",
        "question": "28 C) axk Thc number of components in a tensor oftank r in n-dimcnsion IS :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "A covariant vector $(A_1, A_2)$ is conservative if and only if $\\frac{\\partial A_1}{\\partial x^2} = \\frac{\\partial A_2}{\\partial x^1}$. Because $(-x^1)^2 = +(x^1)^2$, option (C) gives $\\frac{\\partial A_1}{\\partial x^2} = -2x^1 \\sin 2x^2 \\neq +2x^1 \\sin 2x^2 = \\frac{\\partial A_2}{\\partial x^1}$, and options (A), (B), (D) also fail this equality, so none of (A)–(D) as printed is conservative."
      },
      {
        "id": "MAT302F_2023-24_Q30",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q30.png",
        "question": "Aik Aij C) 31. 32. alue of Alij if is skew",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Whether `,k` denotes covariant differentiation or partial differentiation, the product rule yields $(g_{ij} A^i)_{,k} = g_{ij,k} A^i + g_{ij} A^i_{\\ ,k}$, making (A) strictly true (even though $g_{ij,k} = 0$ for covariant differentiation). Simultaneously, by definition of index lowering with the metric tensor $g_{ij} A^i = A_j$, we have $(g_{ij} A^i)_{,k} = A_{j,k}$, making (D) strictly true as well, with no option combining (A) and (D)."
      },
      {
        "id": "MAT302F_2023-24_Q31",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q31.png",
        "question": "Aik Aij C) 31. 32. alue of Alij if is skew",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The covariant divergence of a contravariant rank-2 tensor $A^{ij}$ is $A^{ij}_{,j} = \\frac{1}{\\sqrt{g}} \\frac{\\partial}{\\partial x^j}(A^{ij}\\sqrt{g}) + A^{jk}\\begin{Bmatrix} i \\\\ jk \\end{Bmatrix}$. Since $A^{jk}$ is skew-symmetric ($A^{jk} = -A^{kj}$) and the Christoffel symbol $\\begin{Bmatrix} i \\\\ jk \\end{Bmatrix}$ is symmetric in $j, k$, the contraction $A^{jk}\\begin{Bmatrix} i \\\\ jk \\end{Bmatrix} = 0$, leaving $A^{ij}_{,j} = \\frac{1}{\\sqrt{g}} \\frac{\\partial}{\\partial x^j}(A^{ij}\\sqrt{g})$."
      },
      {
        "id": "MAT302F_2023-24_Q32",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q32.png",
        "question": "Aik Aij C) 31. 32. alue of Alij if is skew",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Here $G^i_j = R^i_j - \\frac{1}{2}R\\delta^i_j$ is the mixed Einstein tensor (cf. Q37). By the contracted second Bianchi identity $R^i_{j,i} = \\frac{1}{2}R_{,j}$ and $\\delta^i_{j,i} = 0$, its covariant divergence is $\\operatorname{div} G^i_j = G^i_{j,i} = R^i_{j,i} - \\frac{1}{2}R_{,j} = 0$."
      },
      {
        "id": "MAT302F_2023-24_Q33",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q33.png",
        "question": "31. 32. alue of Aij if is skew 31. symmetric :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Taking the covariant divergence of $A^i_j = R^i_j + \\delta^i_j(aR + b)$ with constant parameters $a, b$ and using $\\delta^i_{j,i} = 0$ gives $A^i_{j,i} = R^i_{j,i} + aR_{,j}$. By the contracted Bianchi identity $R^i_{j,i} = \\frac{1}{2}R_{,j}$, this becomes $(a + \\frac{1}{2})R_{,j}$, which vanishes identically when $a = -\\frac{1}{2}$."
      },
      {
        "id": "MAT302F_2023-24_Q34",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q34.png",
        "question": "Not defined = R! + + b) then for 33. • = O value of 'a' is : (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "From $ds^2 = g_{ij}dx^i dx^j$, the metric tensor is diagonal with $g_{11} = g_{22} = g_{33} = -1$ and $g_{44} = e^{-x^4}$. Therefore the inverse (conjugate) metric component is $g^{44} = \\frac{1}{g_{44}} = \\frac{1}{e^{-x^4}}$."
      },
      {
        "id": "MAT302F_2023-24_Q35",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q35.png",
        "question": "Not defined = R! + + b) then for 33. • = O value of 'a' is : (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Contracting the second Bianchi identity $R^h_{ijk,l} + R^h_{ikl,j} + R^h_{ilj,k} = 0$ on $h$ and $l$, and then contracting with $g^{ik}$, yields $2R^l_{j,l} = R_{,j}$. Thus $R^l_{j,l} = \\frac{1}{2}R_{,j}$, regardless of the overall sign convention used for the Ricci tensor."
      },
      {
        "id": "MAT302F_2023-24_Q36",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q36.png",
        "question": "-38. 39. 1326 Ka space is flat then we have : (B) g: , = K (constant)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A Riemannian metric tensor $g_{ij}$ must be non-degenerate ($\\det(g_{ij}) \\neq 0$), so $g_{ij} = 0$ everywhere is impossible for a flat space (or any Riemannian space). Under the standard B.Sc. textbook convention using Cartesian/Galilean coordinates for a flat space, $\\frac{\\partial g_{ij}}{\\partial x^k} = 0$, $\\begin{Bmatrix} i \\\\ jk \\end{Bmatrix} = 0$, and $R^a_{ijk} = 0$ all hold, making (C) the incorrect statement."
      },
      {
        "id": "MAT302F_2023-24_Q37",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q37.png",
        "question": "-38. 39. 1326 Ka space is flat then we have : (B) g: , = K (constant)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The covariant form of the Einstein tensor is defined by $G_{ij} = R_{ij} - \\frac{1}{2}Rg_{ij}$ (①). Raising the first index using $g^{ki}$ (and relabeling $k \\to i$) yields the mixed form $G^i_j = R^i_j - \\frac{R}{2}\\delta^i_j$ (②), so both ① and ② are correct."
      },
      {
        "id": "MAT302F_2023-24_Q38",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q38.png",
        "question": "-38. 39. 1326 Ka space is flat then we have : (B) g: , = K (constant)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In standard B.Sc. Tensor Analysis textbook convention, a flat space admits a coordinate system in which all metric components $g_{ij}$ are constants ($g_{ij} = K$), whereas $g_{ij} = 0$ is degenerate and $g_{ij} = R_{ij}$ or $g_{ij} = \\frac{R}{n} R_{ij}$ are false."
      },
      {
        "id": "MAT302F_2023-24_Q39",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q39.png",
        "question": "-38. 39. 1326 Ka space is flat then we have : (B) g: , = K (constant)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The Riemann curvature tensor of the first kind $R_{hijk}$ is skew-symmetric in its first pair ($R_{hijk} = -R_{ihjk}$, A) and second pair ($R_{hijk} = -R_{hikj}$, B), and symmetric under pair exchange ($R_{hijk} = R_{jkhi}$, C). Swapping the middle two indices ($R_{hjik} = R_{hijk}$, D) does not hold in general (e.g., on $S^2$, $R_{1212} \\neq 0$ whereas $R_{1122} = 0$), so (D) is not correct."
      },
      {
        "id": "MAT302F_2023-24_Q40",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q40.png",
        "question": "40. 4 If R, = Kgo then in space Vn value of K is : (C) R/n2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Contracting both sides of $R_{ij} = K g_{ij}$ with the inverse metric tensor $g^{ij}$ in an $n$-dimensional Riemannian space $V_n$ gives $g^{ij}R_{ij} = K g^{ij}g_{ij}$. Since $g^{ij}R_{ij} = R$ and $g^{ij}g_{ij} = \\delta^i_i = n$, we obtain $R = Kn$, hence $K = R/n$."
      },
      {
        "id": "MAT302F_2023-24_Q41",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q41.png",
        "question": "40. 4 If Rij = K go then in Rteanannian space Vn value of K is (C) R/nz",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The mixed Riemann-Christoffel curvature tensor $R^a_{ijk}$ has $1$ contravariant index ($a$) and $3$ covariant indices ($i, j, k$). Contraction pairs one upper index with one lower index, which can be done in $1 \\times 3 = 3$ ways: $R^a_{ajk}$ (vanishing identically in a Riemannian space due to skew-symmetry in the first two covariant indices), $R^a_{iak} = -R_{ik}$, and $R^a_{ija} = R_{ij}$ (the Ricci tensor)."
      },
      {
        "id": "MAT302F_2023-24_Q42",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q42.png",
        "question": "40. 4 If Rij = K go then in Rteanannian space Vn value of K is (C) R/nz",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Here $V_a$ is a covariant tensor of order $(0, 1)$ and $R^a_{ijk}$ is a mixed tensor of order $(1, 3)$. Summing over the dummy index $a$ (inner product / contraction) leaves $0$ contravariant and $3$ covariant free indices ($i, j, k$), giving a covariant tensor of order $(0, 3)$ (as also seen in Ricci's identity $V_{i,jk} - V_{i,kj} = V_a R^a_{ijk}$)."
      },
      {
        "id": "MAT302F_2023-24_Q43",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q43.png",
        "question": "43. Va Rijk is component tensor order : (B) Which is Ricci",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Expanding the second covariant derivative of a mixed tensor $A^i_j$ and antisymmetrizing over $(p, q)$ cancels the partial derivatives and symmetric connection terms $\\Gamma^b_{pq}$, leaving $A^i_{j,pq} - A^i_{j,qp} = A^i_a R^a_{jpq} - A^a_j R^i_{apq}$ (consistent with $V_{j,pq} - V_{j,qp} = V_a R^a_{jpq}$ and $U^i_{,pq} - U^i_{,qp} = -U^a R^i_{apq}$). Options (B) and (C) have mismatched free/dummy indices."
      },
      {
        "id": "MAT302F_2023-24_Q44",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q44.png",
        "question": "The div of covariant vector A, wilh components, P, z sin cos z with the metric ds2 — - (dP)2 + e2(dØ) + (dz)2 in V 3 is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Both English and Hindi print the metric as $ds^2 = (dP)^2 + e^2(d\\phi) + (dz)^2$, which is missing the square on $(d\\phi)^2$, replaces the variable metric coefficient $\\rho^2$ with the constant $e^2$ (while $e$ also appears as Euler's number in $e^\\phi \\cos z$), and uses $P$ and $e$ in the stem while all options contain an undefined lowercase $p$. Even if $(d\\phi)$ is read as $(d\\phi)^2$, the printed metric gives $g = e^2$ and $\\operatorname{div} A = 1 + \\frac{z}{e^2}\\cos\\phi - e^\\phi\\sin z$, which matches none of (A)-(D)."
      },
      {
        "id": "MAT302F_2023-24_Q45",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q45.png",
        "question": "The div of covariant vector A, wilh components, P, z sin cos z with the metric ds2 — - (dP)2 + e2(dØ) + (dz)2 in V 3 is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a smooth scalar invariant $f$, the covariant components of $\\operatorname{grad} f$ are $f_{,i} = \\frac{\\partial f}{\\partial x^i}$. Taking the curl gives $(\\operatorname{curl}(\\operatorname{grad} f))_{ij} = f_{,ij} - f_{,ji} = \\frac{\\partial^2 f}{\\partial x^j \\partial x^i} - \\frac{\\partial^2 f}{\\partial x^i \\partial x^j} = 0$ (and in 3D vector calculus, $\\nabla \\times (\\nabla f) = \\mathbf{0}$)."
      },
      {
        "id": "MAT302F_2023-24_Q46",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q46.png",
        "question": "(A) Ficosch — sin z 2 + + e$ cos z 2 -F FicosØ— eC' sin z Z — —sinch cos z",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In tensor calculus, $\\operatorname{div}(f A) = (f A^i)_{,i} = f_{,i} A^i + f A^i_{,i} = (\\operatorname{grad} f) \\cdot A + f \\operatorname{div} A$. Option (B) represents this identity with the dot product symbol omitted between $\\operatorname{grad}(f)$ and $A$, whereas (A) and (C) invalidly apply $\\operatorname{div}$ to the scalar $f$ and (D) adds a vector $\\operatorname{grad} f$ to a scalar $f \\operatorname{div} A$."
      },
      {
        "id": "MAT302F_2023-24_Q47",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q47.png",
        "question": "46. 47. = f,ii f be",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a scalar invariant $f$, the first covariant derivative is $f_{,i} = \\frac{\\partial f}{\\partial x^i}$ and the second covariant derivative is $f_{,ij} = (f_{,i})_{,j} = \\frac{\\partial^2 f}{\\partial x^j \\partial x^i} - \\Gamma^k_{ij} \\frac{\\partial f}{\\partial x^k}$. By equality of mixed partial derivatives and symmetry $\\Gamma^k_{ij} = \\Gamma^k_{ji}$, it follows that $f_{,ij} = f_{,ji}$. (Options A and C place the comma between $i$ and $j$, writing $f_{i,j}$, which denotes the first covariant derivative of a vector $f_i$, not the second covariant derivative of a scalar $f$.)"
      },
      {
        "id": "MAT302F_2023-24_Q48",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q48.png",
        "question": "48. 49. If Ai is a covartant vector then (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Under coordinate transformation $\\bar{A}_p = \\frac{\\partial x^i}{\\partial \\bar{x}^p} A_i$, differentiating with respect to $\\bar{x}^q$ and antisymmetrizing over $(p, q)$ cancels the second-derivative terms $\\frac{\\partial^2 x^i}{\\partial \\bar{x}^p \\partial \\bar{x}^q} A_i$ because mixed partials commute. Thus $\\frac{\\partial \\bar{A}_p}{\\partial \\bar{x}^q} - \\frac{\\partial \\bar{A}_q}{\\partial \\bar{x}^p} = \\frac{\\partial x^i}{\\partial \\bar{x}^p} \\frac{\\partial x^j}{\\partial \\bar{x}^q} \\left(\\frac{\\partial A_i}{\\partial x^j} - \\frac{\\partial A_j}{\\partial x^i}\\right)$, so it is a covariant tensor of rank $2$ (the curl of $A_i$)."
      },
      {
        "id": "MAT302F_2023-24_Q49",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q49.png",
        "question": "48. 49. If Ai is a covartant vector then (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "With symmetric Christoffel symbols ($\\Gamma^m_{ij} = \\Gamma^m_{ji}$), $A_{ij} = a_{i,j} - a_{j,i} = \\frac{\\partial a_i}{\\partial x^j} - \\frac{\\partial a_j}{\\partial x^i}$ is skew-symmetric ($A_{ij} = -A_{ji}$). Expanding $A_{ij,k} = \\frac{\\partial A_{ij}}{\\partial x^k} - \\Gamma^m_{ik} A_{mj} - \\Gamma^m_{jk} A_{im}$ and summing cyclically over $(i, j, k)$, the partial-derivative terms vanish by commutativity of mixed partials and all connection terms cancel pairwise via $\\Gamma^m_{ab} = \\Gamma^m_{ba}$ and $A_{ab} = -A_{ba}$, yielding $0$."
      },
      {
        "id": "MAT302F_2023-24_Q50",
        "year": "2023-24",
        "course_code": "MAT302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2023-24/Q50.png",
        "question": "50. C) For an invariant f, the value of curl(grad t) is equal to : 50.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a smooth scalar invariant $f$, $(\\operatorname{grad} f)_i = f_{,i} = \\frac{\\partial f}{\\partial x^i}$, so $(\\operatorname{curl}(\\operatorname{grad} f))_{ij} = f_{,ij} - f_{,ji} = 0$ (and in 3D vector analysis, $\\nabla \\times (\\nabla f) = \\mathbf{0}$)."
      }
    ]
  },
  "MAT302F_2024-25": {
    "id": "MAT302F_2024-25",
    "name": "MAT302F: Tensor Analysis (2024-25)",
    "course_code": "MAT302F",
    "course_title": "Tensor Analysis",
    "subject": "Mathematics",
    "year": "2024-25",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/R5UB1kpwxvU?si=E8z9fVNaoKrycdPV",
        "yt_id": "R5UB1kpwxvU"
      }
    ],
    "questions": [
      {
        "id": "MAT302F_2024-25_Q1",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q01.png",
        "question": "An (n — 1) dimensional subspace of Vn is called a : (A) Hypersurface ofVn' (B) Curve 0fVn (C) Surface of Vn",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition in Riemannian geometry, an $m$-dimensional subspace $V_m$ of an $n$-dimensional Riemannian space $V_n$ is called a curve for $m=1$, a surface for $m=2$, and a hypersurface of $V_n$ when $m = n - 1$."
      },
      {
        "id": "MAT302F_2024-25_Q2",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q02.png",
        "question": "An (n — 1) dimensional subspace of Vn is called a : (A) Hypersurface ofVn' (B) Curve 0fVn (C) Surface of Vn",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Under coordinate transformations $x^i \\to \\bar{x}^i$, $\\delta^i_j$ satisfies $\\frac{\\partial \\bar{x}^i}{\\partial x^p}\\frac{\\partial x^q}{\\partial \\bar{x}^j}\\delta^p_q = \\frac{\\partial \\bar{x}^i}{\\partial \\bar{x}^j} = \\bar{\\delta}^i_j$, which is the transformation law of a mixed tensor of type $(1, 1)$ and therefore rank $1 + 1 = 2$."
      },
      {
        "id": "MAT302F_2024-25_Q3",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q03.png",
        "question": "(D) The ensoro ral A tensor of rank 2 • number of independent",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For an anti-symmetric rank-2 tensor $A_{ij} = -A_{ji}$ in $n$ dimensions, all $n$ diagonal components vanish ($A_{ii} = 0$) and the remaining entries satisfy $A_{ji} = -A_{ij}$, leaving $\\binom{n}{2} = \\frac{n(n-1)}{2}$ independent components ($1 \\le i < j \\le n$)."
      },
      {
        "id": "MAT302F_2024-25_Q4",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q04.png",
        "question": "(D) The ensoro ral A tensor of rank 2 • number of independent",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A rank-2 tensor $A_{ij}$ satisfying $A_{ij} = A_{ji}$ for all $i, j$ is invariant under transposition of its two indices, which is the defining property of a symmetric tensor."
      },
      {
        "id": "MAT302F_2024-25_Q5",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q05.png",
        "question": "An ann-symmetnc tensor A symmetric tensor • (D) 1326 5.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Tensor addition is defined component-wise only for tensors of the same variance type, and the sum $A^i_{jk} + B^i_{jk}$ transforms with one contravariant and two covariant transformation factors, remaining a tensor of type $(1, 2)$."
      },
      {
        "id": "MAT302F_2024-25_Q6",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q06.png",
        "question": "5. 6. The addition of two tensors of type (l, 2) is a tensor of type : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If $A_i$ and $B_j$ are two covariant vectors (type $(0, 1)$), their outer product $C_{ij} = A_i B_j$ transforms as $\\bar{C}_{rs} = \\frac{\\partial x^i}{\\partial \\bar{x}^r}\\frac{\\partial x^j}{\\partial \\bar{x}^s} C_{ij}$, which is a covariant tensor of rank $2$ (type $(0, 2)$)."
      },
      {
        "id": "MAT302F_2024-25_Q7",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q07.png",
        "question": "(B) (C) (D) The 6.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "From $x = r\\sin\\theta\\cos\\phi$, $y = r\\sin\\theta\\sin\\phi$, and $z = r\\cos\\theta$, computing $ds^2 = dx^2 + dy^2 + dz^2$ directly yields $ds^2 = dr^2 + r^2 d\\theta^2 + r^2\\sin^2\\theta\\, d\\phi^2$."
      },
      {
        "id": "MAT302F_2024-25_Q8",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q08.png",
        "question": "8. 9. Simplification of ghj(ghj gik — ghk gij) is : (A) (n 1) go",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In an $n$-dimensional Riemannian space $V_n$, $g^{hj} g_{hj} = \\delta^h_h = n$ and $g^{hj} g_{hk} g_{ij} = \\delta^j_k g_{ij} = g_{ik}$, so $g^{hj}(g_{hj} g_{ik} - g_{hk} g_{ij}) = n g_{ik} - g_{ik} = (n - 1) g_{ik}$."
      },
      {
        "id": "MAT302F_2024-25_Q9",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q09.png",
        "question": "8. 9. Simplification of ghj(ghj gik — ghk gij) is : (A) (n 1) go",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In a Riemannian space with metric tensor $g_{ij}$, the squared length of a contravariant vector $u^i$ is the scalar invariant $g_{ij} u^i u^j$, so its magnitude is $u = \\sqrt{g_{ij} u^i u^j}$."
      },
      {
        "id": "MAT302F_2024-25_Q10",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q10.png",
        "question": "(C) (n — 1) ghk (D) (n — 1) ghJ Magnitude of the vector ui (C) (n - 1) ghk 9.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Two nonzero contravariant vectors $u^i$ and $v^j$ have angle $\\theta$ given by $\\cos\\theta = \\frac{g_{ij} u^i v^j}{\\sqrt{g_{ij} u^i u^j}\\sqrt{g_{kl} v^k v^l}}$, so they are orthogonal ($\\theta = \\pi/2$) if and only if $g_{ij} u^i v^j = 0$."
      },
      {
        "id": "MAT302F_2024-25_Q11",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q11.png",
        "question": "I l. The quadratic differential form 11. 12. go dxi dxj (C) qv•g",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In classical Riemannian geometry and tensor analysis, the quadratic differential form $ds^2 = g_{ij} dx^i dx^j$ determining the distance between two adjacent points is interchangeably called the Riemannian metric, the metric, or the line element. Hence (A), (B), and (C) are all valid names in English, making (D) correct."
      },
      {
        "id": "MAT302F_2024-25_Q12",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q12.png",
        "question": "I l. The quadratic differential form gjj dxi dxj 12. gij dxi dxj Which express the distance",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In standard right-handed cylindrical coordinates $(x^1, x^2, x^3) = (r, \\theta, z)$, the Euclidean line element is $ds^2 = dr^2 + r^2 d\\theta^2 + dz^2$. Comparing with $ds^2 = g_{ij} dx^i dx^j$ gives $g_{11} = 1$, $g_{22} = r^2$, $g_{33} = 1$, and $g_{ij} = 0$ for $i \\neq j$, which is $\\operatorname{diag}(1, r^2, 1)$."
      },
      {
        "id": "MAT302F_2024-25_Q13",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q13.png",
        "question": "(B) (C) (D) Metric Line element",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In 3D Euclidean space with Cartesian coordinates $(x, y, z)$, the squared infinitesimal distance $ds^2$ between two contiguous points $(x, y, z)$ and $(x + dx, y + dy, z + dz)$ is given by the Pythagorean relation $ds^2 = dx^2 + dy^2 + dz^2$."
      },
      {
        "id": "MAT302F_2024-25_Q14",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q14.png",
        "question": "14. 15. The inner product of the tensors Aij and Bohr is a tensor of rank : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The tensor $A_j^i$ has rank $2$ and $B_{ef}^h$ has rank $3$, so their outer product $A_j^i B_{ef}^h$ has rank $2 + 3 = 5$. By the standard classical tensor calculus definition, the inner product is formed by outer multiplication followed by a single contraction of one contravariant index of one tensor with one covariant index of the other (e.g., $A_j^e B_{ef}^h$ or $A_h^i B_{ef}^h$), reducing the rank by $2$ to $5 - 2 = 3$."
      },
      {
        "id": "MAT302F_2024-25_Q15",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q15.png",
        "question": "14. 15. The inner product of the tensors Aij and Bohr is a tensor of rank : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Option (A) is true by Jacobi's determinant derivative formula and symmetry cancellation: $\\left\\{\\begin{matrix} i \\\\ ij \\end{matrix}\\right\\} = \\frac{1}{2}g^{ik}\\frac{\\partial g_{ik}}{\\partial x^j} = \\frac{\\partial}{\\partial x^j}(\\log\\sqrt{g})$. Option (B) is true by index-lowering definition of Christoffel symbols: $g_{hk}\\left\\{\\begin{matrix} h \\\\ ij \\end{matrix}\\right\\} = [k, ij]$. However, option (C) is ALSO strictly true because Christoffel symbols of the second kind are symmetric in their lower indices, so $\\left\\{\\begin{matrix} i \\\\ ji \\end{matrix}\\right\\} = \\left\\{\\begin{matrix} i \\\\ ij \\end{matrix}\\right\\} = \\frac{\\partial}{\\partial x^j}(\\log\\sqrt{g})$, while (D) only combines (A) and (B). Since both (C) and (D) (as well as (A) and (B)) are strictly true with no option combining (C) with (A) and (B), MTA applies."
      },
      {
        "id": "MAT302F_2024-25_Q16",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q16.png",
        "question": "15. 16. Which of the following is corect ? IONE) = [k, ij] =ghk ij •",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using this paper's notation $[k, ij] = \\frac{1}{2}\\left(\\frac{\\partial g_{ik}}{\\partial x^j} + \\frac{\\partial g_{jk}}{\\partial x^i} - \\frac{\\partial g_{ij}}{\\partial x^k}\\right)$ (confirmed by Q15(B)) and symmetry $g_{ab} = g_{ba}$, adding $[k, ij]$ and $[i, jk] = \\frac{1}{2}\\left(\\frac{\\partial g_{ji}}{\\partial x^k} + \\frac{\\partial g_{ki}}{\\partial x^j} - \\frac{\\partial g_{jk}}{\\partial x^i}\\right)$ cancels the $\\partial x^i$ and $\\partial x^k$ terms, yielding $[k, ij] + [i, jk] = \\frac{\\partial g_{ik}}{\\partial x^j}$."
      },
      {
        "id": "MAT302F_2024-25_Q17",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q17.png",
        "question": "17. 18. If go = 0 for i *j and i, j, k are unequal then the value of [i, jk] is : Christoffel symbols vanish",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $g_{ab} = 0$ identically whenever $a \\neq b$, and $i, j, k$ are pairwise distinct, we have $g_{ij} = g_{ik} = g_{jk} = 0$ everywhere. Hence all three partial derivatives in $[i, jk] = \\frac{1}{2}\\left(\\frac{\\partial g_{ij}}{\\partial x^k} + \\frac{\\partial g_{ik}}{\\partial x^j} - \\frac{\\partial g_{jk}}{\\partial x^i}\\right)$ vanish identically, giving $[i, jk] = 0$."
      },
      {
        "id": "MAT302F_2024-25_Q18",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q18.png",
        "question": "18:52 a + 863% • MAT 302 MATHEMATICS (Tensor Analysis)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "If all Christoffel symbols vanish identically ($[k, ij] = 0$ and equivalently $\\left\\{\\begin{matrix} h \\\\ ij \\end{matrix}\\right\\} = 0$), then by $\\frac{\\partial g_{ik}}{\\partial x^j} = [k, ij] + [i, jk] = 0$, every $g_{ik}$ has zero partial derivatives and is constant. Conversely, if all $g_{ij}$ are constants, all partial derivatives $\\frac{\\partial g_{ab}}{\\partial x^c}$ vanish, so all Christoffel symbols vanish identically."
      },
      {
        "id": "MAT302F_2024-25_Q19",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q19.png",
        "question": "(C) (D) 2 3 18.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since $A^{ijk}$ is skew-symmetric ($A^{ijk} = -A^{jik}$) while the Christoffel symbol $\\left\\{\\begin{matrix} 1 \\\\ ij \\end{matrix}\\right\\}$ is symmetric in its lower indices $i, j$ ($\\left\\{\\begin{matrix} 1 \\\\ ij \\end{matrix}\\right\\} = \\left\\{\\begin{matrix} 1 \\\\ ji \\end{matrix}\\right\\}$), swapping the dummy indices $i \\leftrightarrow j$ gives $A^{ijk}\\left\\{\\begin{matrix} 1 \\\\ ij \\end{matrix}\\right\\} = -A^{ijk}\\left\\{\\begin{matrix} 1 \\\\ ij \\end{matrix}\\right\\}$, so the contraction equals $0$."
      },
      {
        "id": "MAT302F_2024-25_Q20",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q20.png",
        "question": "(D) None of these 20. The number of components in a tensor ofrank r in n-dimension is : (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In an $n$-dimensional space, each of the $r$ tensor indices independently takes $n$ values ($1, 2, \\dots, n$). Therefore, a tensor of rank $r$ has $n^r$ components."
      },
      {
        "id": "MAT302F_2024-25_Q21",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q21.png",
        "question": "20. 21. The number of components in a tensor of rank r in n-dimension is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The metric tensor is diagonal with $g_{11}=1$, $g_{22}=(x^1)^2$, and $g_{33}=(x^1)^2\\sin^2 x^2$, so $g^{11}=1$ and $g^{1\\lambda}=0$ for $\\lambda\\neq 1$. Hence $\\left\\{\\begin{smallmatrix} 1 \\\\ 22 \\end{smallmatrix}\\right\\} = g^{11}[22,1] = \\frac{1}{2}\\left(\\frac{\\partial g_{21}}{\\partial x^2} + \\frac{\\partial g_{21}}{\\partial x^2} - \\frac{\\partial g_{22}}{\\partial x^1}\\right) = -\\frac{1}{2}\\frac{\\partial}{\\partial x^1}\\left((x^1)^2\\right) = -x^1$."
      },
      {
        "id": "MAT302F_2024-25_Q22",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q22.png",
        "question": "1326 —x —x 22. -9",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In Riemannian geometry, the covariant tensor $g_{ij}$ appearing in $ds^2 = g_{ij}\\,dx^i\\,dx^j$ is universally called both the fundamental tensor and the metric tensor, and its components are functions of the coordinates $(x^1,\\dots,x^n)$ (abbreviated as \"function of $x^i$\"). Combining these gives (D) as the single intended answer."
      },
      {
        "id": "MAT302F_2024-25_Q23",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q23.png",
        "question": "23. (20. If i, j, k takes all values 1,2, ...n then is equal to : If",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Using the summation convention over $i,j \\in \\{1,2,\\dots,n\\}$ and the contraction property of the Kronecker delta, $\\delta^i_j \\delta^j_i = \\delta^i_i = \\sum_{i=1}^n \\delta^i_i = n$."
      },
      {
        "id": "MAT302F_2024-25_Q24",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q24.png",
        "question": "23. (24 If i, j, k takes all values 1 2, .. then is equal to : (C) n2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Contracting the Kronecker deltas over the dummy indices $i$ and $k$ gives $(\\delta^i_j \\delta^k_l + \\delta^i_l \\delta^k_j) A_{ik} = A_{jl} + A_{lj}$. Since $A_{ij}$ is skew-symmetric ($A_{lj} = -A_{jl}$), we obtain $A_{jl} - A_{jl} = 0$."
      },
      {
        "id": "MAT302F_2024-25_Q25",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q25.png",
        "question": "(20. 25. 2 If Aij is a skew symmetric tensor, then the value of (6} 61k + öå öjk)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In rectangular Cartesian coordinates, the metric tensor is $g_{ij} = \\delta_{ij}$. Lowering the index of a contravariant vector $A^j$ gives $A_i = g_{ij} A^j = \\delta_{ij} A^j = A^i$, so the contravariant and covariant components are identical."
      },
      {
        "id": "MAT302F_2024-25_Q26",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q26.png",
        "question": "26. The covariant derivative of contravariant vector is : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The covariant derivative of a contravariant vector $A^i$ is $A^i_{,j} = \\frac{\\partial A^i}{\\partial x^j} + \\left\\{\\begin{smallmatrix} i \\\\ kj \\end{smallmatrix}\\right\\} A^k$, which transforms with one contravariant index $i$ and one covariant index $j$, making it a mixed tensor of type $(1,1)$ (order 2)."
      },
      {
        "id": "MAT302F_2024-25_Q27",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q27.png",
        "question": "26. The covariant derivative of contravariant vector is : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "The printed symbol $g^{ij}_{jk}$ (identical in both English and Hindi, with no comma or semicolon) is undefined in tensor calculus: the metric tensor has order 2 ($g_{ij}$, $g^{ij}$, or $g^i_j=\\delta^i_j$), and if interpreted as $g^{ij}g_{jk}=\\delta^i_k$ it is a $(1,1)$-tensor, which matches none of (A)–(D). Although it may be a corrupted misprint for a covariant derivative such as $g^{ij}_{,k}$ (with `;` or `,` misprinted as `j`) or $g^{ij}_{,jk}$ (missing comma), both of which vanish by Ricci's theorem ($0$), the printed notation itself is fatally undefined and ambiguous."
      },
      {
        "id": "MAT302F_2024-25_Q28",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q28.png",
        "question": "(B) (C) (D) Covariant tensor of order 2 Mixed tensor of order 2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For scalar fields $\\phi$ and $\\Psi$, $\\operatorname{div}(\\Psi\\nabla\\phi) = \\Psi\\nabla^2\\phi + \\nabla\\phi\\cdot\\nabla\\Psi$ and $\\operatorname{grad}(\\phi\\Psi) = \\nabla(\\phi\\Psi) = \\phi\\nabla\\Psi + \\Psi\\nabla\\phi$ are valid identities, making (A), (B), and (D) true. Since $\\nabla\\times\\nabla\\phi = \\mathbf{0}$, $\\operatorname{Curl}(\\Psi\\nabla\\phi) = \\nabla\\Psi \\times \\nabla\\phi \\neq \\nabla\\phi + \\nabla\\Psi$, so (C) is not correct."
      },
      {
        "id": "MAT302F_2024-25_Q29",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q29.png",
        "question": "29. 30. The angle between a vector of constant magnitude and its intrinsic derivative in any",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "If $A^i$ has constant magnitude along a curve ($g_{ij} A^i A^j = \\text{const}$), taking its intrinsic derivative gives $2 g_{ij} A^i \\frac{\\delta A^j}{\\delta t} = 0$ since $\\frac{\\delta g_{ij}}{\\delta t} = 0$. Thus $g_{ij} A^i \\frac{\\delta A^j}{\\delta t} = 0$, meaning a vector of constant magnitude and its (nonzero) intrinsic derivative are orthogonal, so the angle between them is $\\pi/2$."
      },
      {
        "id": "MAT302F_2024-25_Q30",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q30.png",
        "question": "29. 30. The angle between a vector of constant magnitude and its intrinsic derivative in any",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a scalar invariant $\\phi$, $\\phi_{,i} = \\frac{\\partial\\phi}{\\partial x^i}$, so its second covariant derivative is $\\phi_{,ij} = \\frac{\\partial^2\\phi}{\\partial x^j \\partial x^i} - \\left\\{\\begin{smallmatrix} k \\\\ ij \\end{smallmatrix}\\right\\} \\frac{\\partial\\phi}{\\partial x^k}$. Because mixed partial derivatives commute and $\\left\\{\\begin{smallmatrix} k \\\\ ij \\end{smallmatrix}\\right\\} = \\left\\{\\begin{smallmatrix} k \\\\ ji \\end{smallmatrix}\\right\\}$, we have $\\phi_{,ij} = \\phi_{,ji}$, so $\\phi_{,ij}$ is a symmetric tensor."
      },
      {
        "id": "MAT302F_2024-25_Q31",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q31.png",
        "question": "(C) (D) Symmetric vector Scalar invariant Value of q,) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Since covariant differentiation of a covariant vector $v_a$ produces a covariant tensor of order $2$, $\\bar{v}_{i,j}$ transforms as $v_{a,b} \\frac{\\partial x^a}{\\partial \\bar{x}^i} \\frac{\\partial x^b}{\\partial \\bar{x}^j}$. Both options (B) and (C) print this exact identical expression in both the English and Hindi columns, making a unique single option impossible."
      },
      {
        "id": "MAT302F_2024-25_Q32",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q32.png",
        "question": "32. is equal to : avi (A) axj",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition, the covariant derivative of a covariant vector $v_i$ with respect to $x^j$ is $v_{i,j} = \\frac{\\partial v_i}{\\partial x^j} - v_a \\begin{Bmatrix} a \\\\ ij \\end{Bmatrix}$, where the dummy index $a$ is contracted between $v_a$ and the upper index of the Christoffel symbol of the second kind. Options (B), (C), and (D) have mismatched free/dummy indices."
      },
      {
        "id": "MAT302F_2024-25_Q33",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q33.png",
        "question": "32. Vi,j is equal to : (A) (D) Ovi",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In tensor calculus, the curl of a covariant vector $A_i$ is defined by $A_{i,j} - A_{j,i}$, which simplifies to $\\frac{\\partial A_i}{\\partial x^j} - \\frac{\\partial A_j}{\\partial x^i}$ because the Christoffel symbols cancel by symmetry $\\begin{Bmatrix} a \\\\ ij \\end{Bmatrix} = \\begin{Bmatrix} a \\\\ ji \\end{Bmatrix}$. An irrotational vector has vanishing curl ($\\text{curl } A_i = 0$), which is equivalent to $\\frac{\\partial A_i}{\\partial x^j} = \\frac{\\partial A_j}{\\partial x^i}$, so both (A) and (B) hold."
      },
      {
        "id": "MAT302F_2024-25_Q34",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q34.png",
        "question": "Oxi ai i 33 34.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $\\frac{\\partial A_i}{\\partial x^j} - \\frac{\\partial A_j}{\\partial x^i} = A_{i,j} - A_{j,i}$ (or directly under coordinate transformation $x \\to \\bar{x}$, the second-derivative terms $A_p \\frac{\\partial^2 x^p}{\\partial \\bar{x}^j \\partial \\bar{x}^i}$ cancel by symmetry), it transforms as $\\left(\\frac{\\partial A_p}{\\partial x^q} - \\frac{\\partial A_q}{\\partial x^p}\\right) \\frac{\\partial x^p}{\\partial \\bar{x}^i} \\frac{\\partial x^q}{\\partial \\bar{x}^j}$, which is a covariant tensor of order $2$."
      },
      {
        "id": "MAT302F_2024-25_Q35",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q35.png",
        "question": "35. 36. Divergence of a covariant vector 35. is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The divergence of a covariant vector $A_k$ is defined as $\\text{div } A_k = g^{kj} A_{k,j} = (g^{kj} A_k)_{,j} = A^j_{,j}$, which is a scalar invariant (A) equal to the divergence of its associated contravariant vector $A^j = g^{kj} A_k$ (B), and by the Voss–Weyl identity equals $\\frac{1}{\\sqrt{g}} \\frac{\\partial}{\\partial x^j}(\\sqrt{g}\\, g^{kj} A_k)$ (C, with $\\sqrt{q}$ as an obvious typo for $\\sqrt{g}$). Hence (D) is the clear intended answer."
      },
      {
        "id": "MAT302F_2024-25_Q36",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q36.png",
        "question": "35. 36. Divergence of a covariant vector is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Because $A^{ab}$ is a contravariant tensor of order $2$, its covariant derivative $A^{ab}_{,c}$ is a mixed tensor of contravariant order $2$ and covariant order $1$. Under a coordinate change $x \\to \\bar{x}$, it transforms as $\\bar{A}^{ij}_{,k} = A^{ab}_{,c} \\frac{\\partial \\bar{x}^i}{\\partial x^a} \\frac{\\partial \\bar{x}^j}{\\partial x^b} \\frac{\\partial x^c}{\\partial \\bar{x}^k}$."
      },
      {
        "id": "MAT302F_2024-25_Q37",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q37.png",
        "question": "gkjAk) 36. (C) (D) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "From $ds^2 = (dx^1)^2 + (x^1)^2 (dx^2)^2$, we have $g_{11} = 1$, $g_{22} = (x^1)^2$, $\\sqrt{g} = |x^1|$, $g^{11} = 1$, and $g^{22} = (x^1)^{-2}$. For the printed components $A_1 = x^1 \\cos 2x^2$ and $A_2 = (-x^1)^2 \\sin 2x^2 = (x^1)^2 \\sin 2x^2$, $\\text{div } A_i = \\frac{1}{x^1}\\frac{\\partial}{\\partial x^1}(x^1 A_1) + \\frac{1}{x^1}\\frac{\\partial}{\\partial x^2}\\left(\\frac{A_2}{x^1}\\right) = 2\\cos 2x^2 + 2\\cos 2x^2 = 4\\cos 2x^2$ (defined for $x^1 \\neq 0$), which matches none of (A)–(D)."
      },
      {
        "id": "MAT302F_2024-25_Q38",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q38.png",
        "question": "38. If u is a vector of constant magnitude the uvu is : 38.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using the vector identity $\\frac{1}{2}\\nabla(\\mathbf{u} \\cdot \\mathbf{u}) = (\\mathbf{u} \\cdot \\nabla)\\mathbf{u} + \\mathbf{u} \\times \\text{curl }\\mathbf{u}$, constant magnitude ($|\\mathbf{u}|^2 = \\text{const}$) makes the left-hand side vanish, yielding $(\\mathbf{u} \\cdot \\nabla)\\mathbf{u} = -\\mathbf{u} \\times \\text{curl }\\mathbf{u}$. Under the inline typography omitting dot/cross operators, this matches (B)."
      },
      {
        "id": "MAT302F_2024-25_Q39",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q39.png",
        "question": "38. u is a vector of constant magnitude the uvu is : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The covariant derivative of a mixed tensor $A^i_j$ with respect to $x^k$ carries a $+$ Christoffel term for the contravariant index $i$ and a $-$ Christoffel term for the covariant index $j$: $A^i_{j,k} = \\frac{\\partial A^i_j}{\\partial x^k} + A^h_j \\begin{Bmatrix} i \\\\ hk \\end{Bmatrix} - A^i_h \\begin{Bmatrix} h \\\\ jk \\end{Bmatrix}$."
      },
      {
        "id": "MAT302F_2024-25_Q40",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q40.png",
        "question": "(D) (A) (B) (D) None of above",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Under the standard Riemannian geometry convention $R^a_{ijk} = \\partial_j \\Gamma^a_{ik} - \\partial_k \\Gamma^a_{ij} + \\Gamma^a_{bj}\\Gamma^b_{ik} - \\Gamma^a_{bk}\\Gamma^b_{ij}$, Ricci's identities give $v_{i,jk} - v_{i,kj} = v_a R^a_{ijk}$ (A is true) and $v^i_{,jk} - v^i_{,kj} = g^{ia}(v_{a,jk} - v_{a,kj}) = g^{ia} v^c R_{cajk} = -g^{ia} v^c R_{acjk} = -v^a R^i_{ajk}$ (C is true). Thus (B) has the wrong sign and is not correct."
      },
      {
        "id": "MAT302F_2024-25_Q41",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q41.png",
        "question": "1326 41. 42. MAT 302 Rij t",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the standard Riemannian geometry convention used in this paper (corroborated by Q42), the Ricci tensor $R_{ij}$ is obtained by contracting the contravariant index $a$ of the curvature tensor $R^a_{ijk}$ with its last covariant index $k$, giving $R_{ij} = R^a_{ija}$. Contracting with the first covariant index gives $R^a_{aij} = 0$, while $R^a_{iaj} = -R^a_{ija}$ under skew-symmetry in the last two indices and $R^i_{jaa}$ is not a valid index contraction."
      },
      {
        "id": "MAT302F_2024-25_Q42",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q42.png",
        "question": "1326 41. 42. MAT 302 Rij t",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The scalar curvature $R$ is defined as the trace (contraction) of the Ricci tensor with the conjugate metric tensor, $R = g^{ij} R_{ij}$. Since $R_{ij} = R^a_{ija}$ in this paper's convention (see Q41), this is equivalently $R = g^{ij} R^a_{ija}$, making both (A) and (B) correct."
      },
      {
        "id": "MAT302F_2024-25_Q43",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q43.png",
        "question": "42. 43. (B) (C) (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "An $n$-dimensional Riemannian space is an Einstein space if its Ricci tensor is proportional to the metric tensor, $R_{ij} = \\lambda g_{ij}$. Contracting both sides with $g^{ij}$ yields $R = \\lambda g^{ij} g_{ij} = \\lambda n$, so $\\lambda = \\frac{R}{n}$ and $R_{ij} = \\frac{R}{n} g_{ij}$."
      },
      {
        "id": "MAT302F_2024-25_Q44",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q44.png",
        "question": "(A) (B) (C) (D) R = gij Rij",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The mixed Einstein tensor is $G^i_j = R^i_j - \\frac{1}{2} \\delta^i_j R$. Taking its covariant divergence and applying the contracted Bianchi second identity $R^i_{j,i} = \\frac{1}{2} R_{,j}$ along with $\\delta^i_{j,i} = 0$ gives $G^i_{j,i} = \\frac{1}{2} R_{,j} - \\frac{1}{2} R_{,j} = 0$."
      },
      {
        "id": "MAT302F_2024-25_Q45",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q45.png",
        "question": "If ds2 —(dxt)2 — (dx2)2 — (dx3)2 + then is equal to : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For the diagonal metric, $g_{44} = e^{-x^4}$ and $g^{44} = (g_{44})^{-1} = e^{x^4}$, with $g^{4k} = 0$ for $k \\neq 4$. Therefore $\\begin{Bmatrix} 4 \\\\ 44 \\end{Bmatrix} = g^{44} [44, 4] = \\frac{1}{2} g^{44} \\frac{\\partial g_{44}}{\\partial x^4} = \\frac{1}{2} e^{x^4} \\left(-e^{-x^4}\\right) = -\\frac{1}{2}$."
      },
      {
        "id": "MAT302F_2024-25_Q46",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q46.png",
        "question": "46. 47. (D) If Alj = R} + 6} (aR + b) then for what value of a, Aij,i = 0 ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Taking the divergence of $A^i_j = R^i_j + \\delta^i_j (aR + b)$ (treating $a, b$ as constants and using $\\delta^i_{j,i} = 0$) gives $A^i_{j,i} = R^i_{j,i} + a R_{,j}$. Using the contracted Bianchi identity $R^i_{j,i} = \\frac{1}{2} R_{,j}$, we get $\\left(\\frac{1}{2} + a\\right) R_{,j} = 0$, which holds identically when $a = -\\frac{1}{2}$."
      },
      {
        "id": "MAT302F_2024-25_Q47",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q47.png",
        "question": "46. 47. (D) If Alj = R} + 6} (aR + b) then for what value of a, Aij,i = 0 ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "The Riemann curvature tensor of the first kind $R_{hijk}$ is skew-symmetric in $(h, i)$ and in $(j, k)$, and symmetric under pair exchange $(h, i) \\leftrightarrow (j, k)$. Thus (A) $-R_{hikj} = -(-R_{hijk}) = R_{hijk}$ is true, and (C) $R_{ihkj} = -R_{hikj} = R_{hijk}$ (swapping both $(h,i)$ and $(j,k)$ simultaneously gives $(-1)(-1) = +1$) is also strictly true, whereas (B) and (D) equal $-R_{hijk}$."
      },
      {
        "id": "MAT302F_2024-25_Q48",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q48.png",
        "question": "a = g Rij then : Ri,a 49. (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the contracted Bianchi second identity, the covariant divergence of the mixed Ricci tensor $R^a_j = g^{ai} R_{ij}$ satisfies $R^a_{j,a} = \\frac{1}{2} R_{,j}$. Since $R$ is a scalar invariant, its covariant derivative $R_{,j}$ equals the ordinary partial derivative $\\frac{\\partial R}{\\partial x^j}$, matching option (B)."
      },
      {
        "id": "MAT302F_2024-25_Q49",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q49.png",
        "question": "= gai Rij then : 2 axj ¯ 2öxi 49. If",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "From the definition of the Riemann-Christoffel curvature tensor $R^a_{ijk}$ (equivalently via the Ricci identity $A_{i,jk} - A_{i,kj} = \\pm A_a R^a_{ijk}$), interchanging $j$ and $k$ negates the tensor: $R^a_{ikj} = -R^a_{ijk}$. Hence $R^a_{ijk}$ is skew-symmetric in $j$ and $k$."
      },
      {
        "id": "MAT302F_2024-25_Q50",
        "year": "2024-25",
        "course_code": "MAT302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2024-25/Q50.png",
        "question": "49. 50. (D) None of these The curvature tensor Rik is skew-symmetric is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a torsion-free (Riemannian) connection, the cyclic sum of the mixed curvature tensor over its three covariant indices vanishes identically: $R^a_{ijk} + R^a_{jki} + R^a_{kij} = 0$. This algebraic identity is known as Bianchi's First Identity (first Bianchi identity)."
      }
    ]
  },
  "MAT302F_2025-26": {
    "id": "MAT302F_2025-26",
    "name": "MAT302F: Tensor Analysis (2025-26)",
    "course_code": "MAT302F",
    "course_title": "Tensor Analysis",
    "subject": "Mathematics",
    "year": "2025-26",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/QPEpeHTDXts?si=0PDAuFH_JrxGC6n7",
        "yt_id": "QPEpeHTDXts"
      }
    ],
    "questions": [
      {
        "id": "MAT302F_2025-26_Q1",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q01.png",
        "question": "1. 2. The value of6ji öiLis A tensor of rank 0 is called a (A) Vector",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using the Einstein summation convention in an $n$-dimensional space, contracting over the repeated indices gives $\\delta_j^i \\delta_i^j = \\delta_i^i = \\sum_{i=1}^n \\delta_i^i = n$."
      },
      {
        "id": "MAT302F_2025-26_Q2",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q02.png",
        "question": "1. 2. The value of6ji öiLis A tensor of rank 0 is called a (A) Vector",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A tensor of rank (order) $0$ has $n^0 = 1$ component that remains invariant under coordinate transformations, which is by definition a scalar (whereas rank $1$ corresponds to a vector and rank $2$ to a matrix)."
      },
      {
        "id": "MAT302F_2025-26_Q3",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q03.png",
        "question": "n 2. (C) A tensor of rank 0 is called a : (A) Vector",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A scalar invariant (rank-$0$ tensor) satisfies $\\bar{\\phi}(\\bar{x}) = \\phi(x)$, so its value is unchanged under coordinate transformations, unlike general symmetric, skew-symmetric, or reciprocal tensors whose components transform via Jacobian factors."
      },
      {
        "id": "MAT302F_2025-26_Q4",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q04.png",
        "question": "(C) 4. Scalar (C) Matrix (D) None",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the standard convention for tensor type $(p,q)$, $p$ denotes the number of contravariant (upper) indices and $q$ denotes the number of covariant (lower) indices. Thus a tensor with two contravariant indices and one covariant index is of type $(2,1)$."
      },
      {
        "id": "MAT302F_2025-26_Q5",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q05.png",
        "question": "5. 6. If Aij arer n2 quantities Ajk is equal to : (B) ' Aki",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the substitution property of the Kronecker delta ($\\delta_j^i = 1$ for $j=i$ and $0$ otherwise), summing over the dummy index $j$ replaces $j$ by $i$ in the first index position: $A^{jk} \\delta_j^i = A^{ik}$."
      },
      {
        "id": "MAT302F_2025-26_Q6",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q06.png",
        "question": "5. 6. If Aij arer n2 quantities Ajk is equal to : (B) ' Aki",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Under a coordinate transformation $x^j \\mapsto \\bar{x}^i$, the components of a covariant vector (type $(0,1)$ tensor) transform by the inverse Jacobian law $\\bar{v}_i = \\frac{\\partial x^j}{\\partial \\bar{x}^i} v_j$ (summed over $j$)."
      },
      {
        "id": "MAT302F_2025-26_Q7",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q07.png",
        "question": "6. (D) Aft The function Vi and 17, of xi and respectively are component o a covariant vector",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a totally skew-symmetric covariant tensor $A_{ijk}$ of order $3$ in an $n$-dimensional space, any component with repeated indices vanishes and all $3!$ permutations of three distinct indices determine one another up to sign, leaving $\\binom{n}{3} = {}^nC_3$ independent components."
      },
      {
        "id": "MAT302F_2025-26_Q8",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q08.png",
        "question": "8. 6. Aij 2 If Aij are components of a skew 8. symmetriC ,tensor of rder",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Contracting the Kronecker deltas over $i$ and $k$ gives $(\\delta_j^i \\delta_l^k + \\delta_l^i \\delta_j^k) A_{ik} = A_{jl} + A_{lj}$. Since $A_{ij}$ is skew-symmetric ($A_{lj} = -A_{jl}$), this simplifies to $A_{jl} - A_{jl} = 0$."
      },
      {
        "id": "MAT302F_2025-26_Q9",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q09.png",
        "question": "8. 6. Aij 2 If Aij are components of a skew 8. symmetriC ,tensor of rder",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a scalar field $\\phi$, the gradient components $\\frac{\\partial \\phi}{\\partial x^i}$ transform as $\\frac{\\partial \\bar{\\phi}}{\\partial \\bar{x}^i} = \\frac{\\partial x^j}{\\partial \\bar{x}^i} \\frac{\\partial \\phi}{\\partial x^j}$, which defines a covariant vector ($0$ contravariant and $1$ covariant index), i.e., a tensor of type $(0,1)$."
      },
      {
        "id": "MAT302F_2025-26_Q10",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q10.png",
        "question": "(C) Alj 6. 10. (C) Alj The gradient",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Under a general coordinate transformation, the Christoffel symbols of the first kind $[ij,k]$ acquire an inhomogeneous second-derivative term $g_{ab}\\frac{\\partial^2 x^a}{\\partial \\bar{x}^p \\partial \\bar{x}^q}\\frac{\\partial x^b}{\\partial \\bar{x}^r}$ in addition to the tensorial Jacobian terms, so they do not satisfy the tensor transformation law and are not tensors."
      },
      {
        "id": "MAT302F_2025-26_Q11",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q11.png",
        "question": "(B) (C) (D) Not tensors Scalars",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The quotient law states that if the inner product (contraction) of a given set of functions with an arbitrary tensor yields a tensor, then the original quantity must itself be a tensor. Thus, it is used as a criterion to prove that a quantity is a tensor without directly verifying its full transformation law."
      },
      {
        "id": "MAT302F_2025-26_Q12",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q12.png",
        "question": "(C) (D) The 13. 14.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Writing $ds^2 = g_{ij} dx^i dx^j$ with $(x^1, x^2, x^3) = (x, y, z)$ and $g_{ij} = g_{ji}$ gives $g_{11}=2, g_{22}=1, g_{33}=1, g_{12}=1, g_{23}=-3, g_{13}=2$. Expanding the symmetric determinant gives $g = |g_{ij}| = 2(1 - 9) - 1(1 + 6) + 2(-3 - 2) = -16 - 7 - 10 = -33$ (and even $|-33| = 33$). None of the printed options (2, 16, -2, 0) is correct and there is no 'None of these' option."
      },
      {
        "id": "MAT302F_2025-26_Q13",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q13.png",
        "question": "(C) (D) The 13. 14.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In a Riemannian space $V_n$ with metric tensor $g_{ij}$, the angle $\\theta$ between two non-null vectors $u^i$ and $v^j$ satisfies $\\cos\\theta = \\frac{g_{ij} u^i v^j}{\\sqrt{g_{pq} u^p u^q}\\sqrt{g_{rs} v^r v^s}}$. Hence $u^i$ and $v^j$ are orthogonal ($\\theta = \\pi/2$, $\\cos\\theta = 0$) if and only if their inner product vanishes: $g_{ij} u^i v^j = 0$."
      },
      {
        "id": "MAT302F_2025-26_Q14",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q14.png",
        "question": "(C) (D) The 13. 14.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using the Christoffel symbol of the first kind $[k, ij] = \\frac{1}{2}\\left(\\frac{\\partial g_{ik}}{\\partial x^j} + \\frac{\\partial g_{jk}}{\\partial x^i} - \\frac{\\partial g_{ij}}{\\partial x^k}\\right)$ and $[i, kj] = \\frac{1}{2}\\left(\\frac{\\partial g_{ki}}{\\partial x^j} + \\frac{\\partial g_{ji}}{\\partial x^k} - \\frac{\\partial g_{kj}}{\\partial x^i}\\right)$, symmetry $g_{\\alpha\\beta} = g_{\\beta\\alpha}$ cancels the last two pairs of terms and leaves $[k, ij] + [i, kj] = \\frac{\\partial g_{ik}}{\\partial x^j}$. (Equivalently, this follows from Ricci's lemma $g_{ik,j} = 0$.)"
      },
      {
        "id": "MAT302F_2025-26_Q15",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q15.png",
        "question": "15. The valde of [k, ijl •s • YouTube k(C) Both (h) and (B) (D) None of these",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By definition, the Christoffel symbol of the second kind is obtained by raising the isolated index via $\\left\\{\\begin{matrix} h \\\\ i \\; j \\end{matrix}\\right\\} = g^{hk}[k, ij]$. Lowering the index $h$ back with $g_{hk}$ yields $g_{hk}\\left\\{\\begin{matrix} h \\\\ i \\; j \\end{matrix}\\right\\} = g_{hk}g^{hm}[m, ij] = \\delta_k^m [m, ij] = [k, ij]$, whereas (A) contracts $g_{kh}$ with a lower index $h$ in $\\left\\{\\begin{matrix} i \\\\ j \\; h \\end{matrix}\\right\\}$ and does not equal $[k, ij]$ in general."
      },
      {
        "id": "MAT302F_2025-26_Q16",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q16.png",
        "question": "k(C) Both (A) and (B) (D) None of these 01 Divergence ofa vector Ai is : (A) DiAi (D) None",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The divergence of a contravariant vector $A^i$ is the contracted covariant derivative $A^i_{,i} = \\partial_i A^i + \\Gamma^i_{ij} A^j$. Option (B) prints $A^i_i$ (using classical subscript notation for covariant differentiation as in Levi-Civita/McConnell, or omitting the comma in $A^i_{,i}$), whereas (A) and (C) give only individual terms of the sum."
      },
      {
        "id": "MAT302F_2025-26_Q17",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q17.png",
        "question": "(D) None 17. The covariant derivative of covariant vector IS : (A) Symmetric",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a covariant vector $A_i$, the covariant derivative is $A_{i,j} = \\frac{\\partial A_i}{\\partial x^j} - \\Gamma^k_{ij} A_k$. Because $\\Gamma^k_{ij} = \\Gamma^k_{ji}$, $A_{i,j} - A_{j,i} = \\frac{\\partial A_i}{\\partial x^j} - \\frac{\\partial A_j}{\\partial x^i}$, which is non-zero in general (and $A_{i,j} + A_{j,i} \\neq 0$ in general), so $A_{i,j}$ is neither symmetric nor skew-symmetric, i.e., non-symmetric."
      },
      {
        "id": "MAT302F_2025-26_Q18",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q18.png",
        "question": "(D) None 17. The covariant derivative of covariant vector IS : (A) Symmetric",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Ricci's theorem (Ricci's lemma) states that the metric tensors $g_{ij}$ and $g^{ij}$ as well as the Kronecker delta $\\delta^i_j$ are covariantly constant: $g_{ij,k} = 0$, $\\delta^i_{j,k} = \\begin{Bmatrix}i\\\\j\\;k\\end{Bmatrix} - \\begin{Bmatrix}i\\\\j\\;k\\end{Bmatrix} = 0$, and differentiating $g^{il}g_{lj}=\\delta^i_j$ gives $g^{ij}_{,k} = 0$. Hence all of (A), (B), and (C) hold."
      },
      {
        "id": "MAT302F_2025-26_Q19",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q19.png",
        "question": "19. O. Rfjk The curvature tensor Rijk is skew 19. å-ej-r",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "From the Ricci identity $A_{i,jk} - A_{i,kj} = \\pm A_a R^a_{ijk}$, the Riemann curvature tensor $R^a_{ijk} = \\pm\\left(\\partial_j \\Gamma^a_{ik} - \\partial_k \\Gamma^a_{ij} + \\Gamma^m_{ik}\\Gamma^a_{mj} - \\Gamma^m_{ij}\\Gamma^a_{mk}\\right)$ changes sign when $j$ and $k$ are interchanged, so $R^a_{ijk} = -R^a_{ikj}$ is skew-symmetric in $j$ and $k$."
      },
      {
        "id": "MAT302F_2025-26_Q20",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q20.png",
        "question": "19. O. Rfjk The curvature tensor Rijk is skew 19. å-ej-r",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A Riemannian or pseudo-Riemannian space whose Ricci tensor vanishes identically ($R_{ij} = 0$) is by definition called a Ricci-flat space. A flat space requires the full Riemann curvature tensor $R^a_{ijk}$ to vanish, while the Einstein tensor is the tensor $G_{ij} = R_{ij} - \\frac{1}{2} R g_{ij}$ rather than a space."
      },
      {
        "id": "MAT302F_2025-26_Q21",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q21.png",
        "question": "(B) (C) (D) j and k i and k",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In Riemannian geometry and general relativity, the Einstein tensor is defined as $G_{ij} = R_{ij} - \\frac{1}{2} R g_{ij}$, where $R_{ij}$ is the Ricci tensor, $R = g^{kl} R_{kl}$ is the scalar curvature, and $g_{ij}$ is the metric tensor; by the contracted Bianchi identity, its divergence vanishes identically ($G^j_{i;j} = 0$)."
      },
      {
        "id": "MAT302F_2025-26_Q22",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q22.png",
        "question": "(C) Flat space (D) None Einstein tensor is defined as : 21. Gij = g",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Riemann curvature tensor $R^i_{jkl}$ of type $(1,3)$ (or $R_{ijkl}$ of type $(0,4)$) has four tensor indices, so its total rank (order) is $1 + 3 = 4$."
      },
      {
        "id": "MAT302F_2025-26_Q23",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q23.png",
        "question": "23. 4. Curl of covariant vector is ouTube (A) Anti symmetriegerivativ&",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a covariant vector field $A_i$ in a torsion-free connection, the curl is defined as $A_{i;j} - A_{j;i} = \\frac{\\partial A_i}{\\partial x^j} - \\frac{\\partial A_j}{\\partial x^i}$, which is the antisymmetric derivative (skew-symmetric rank-$2$ tensor) of $A_i$."
      },
      {
        "id": "MAT302F_2025-26_Q24",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q24.png",
        "question": "23. 4. Curl of covariant vector is ouTube (A) Anti symmetriegerivativ&",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The divergence of a mixed tensor $T^i_j$ of type $(1,1)$ is formed by contracting its contravariant index with the covariant differentiation index, giving $T^i_{j;i}$ (written $T^i_{j,i}$ in comma-for-covariant-derivative notation, or $T^{ij}_{;j}$ if contracting the covariant slot via $g^{jk}$). By contrast, option (A) prints $T^i_{i,j} = (T^i_i)_{,j}$, which is the gradient of the scalar trace $T^i_i$, while (B) and (C) are undifferentiated tensors; thus none of (A)–(C) is correct and (D) is strictly true as printed."
      },
      {
        "id": "MAT302F_2025-26_Q25",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q25.png",
        "question": "(D) None Laplacian of a scalar function 26 9433 26.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Under coordinate transformation $\\bar{x}^i = \\bar{x}^i(x)$, the partial derivatives of a scalar $\\phi$ transform as $\\frac{\\partial \\phi}{\\partial \\bar{x}^i} = \\frac{\\partial x^j}{\\partial \\bar{x}^i}\\frac{\\partial \\phi}{\\partial x^j}$, which is the transformation law of a covariant vector (tensor of rank $1$)."
      },
      {
        "id": "MAT302F_2025-26_Q26",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q26.png",
        "question": "(D) None Laplacian of a scalar function 26 9433 26.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In Cartesian tensor notation (with comma denoting partial differentiation and repeated indices summed), the Laplacian of a scalar field $\\phi$ is $\\nabla^2 \\phi = \\sum_i \\frac{\\partial^2 \\phi}{(\\partial x^i)^2} = \\phi_{,ii}$."
      },
      {
        "id": "MAT302F_2025-26_Q27",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q27.png",
        "question": "27. $1 27. A conservative vector geld has (A) Zero purl (B) Zero divergence (C) Constant magnitude",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A conservative vector field is expressible as the gradient of a scalar potential, $\\mathbf{F} = \\nabla \\phi$ (or $F_i = \\partial_i \\phi$), whose curl vanishes identically since mixed partial derivatives commute ($\\nabla \\times \\nabla \\phi = \\mathbf{0}$, or $F_{i;j} - F_{j;i} = 0$)."
      },
      {
        "id": "MAT302F_2025-26_Q28",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q28.png",
        "question": "27. $1 27. A conservative vector geld has (A) Zero purl (B) Zero divergence (C) Constant magnitude",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Covariant differentiation of a tensor $T^{i_1 \\dots i_r}_{j_1 \\dots j_s}$ of type $(r,s)$ appends one additional covariant differentiation index $k$, producing $T^{i_1 \\dots i_r}_{j_1 \\dots j_s ; k}$, which transforms as a tensor of type $(r, s+1)$."
      },
      {
        "id": "MAT302F_2025-26_Q29",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q29.png",
        "question": "28. O. N on The covariant derivative of a tensor of type (r, s) is a tensor of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Ricci tensor $R_{ij}$ of type $(0,2)$ is obtained by contracting the contravariant index of the Riemann–Christoffel curvature tensor $R^k_{ijk}$ (type $(1,3)$) with a covariant index, i.e., $R_{ij} = R^k_{ijk}$ (or $R^k_{ikj}$ depending on sign convention)."
      },
      {
        "id": "MAT302F_2025-26_Q30",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q30.png",
        "question": "Ricci tensor is obtained by : Differentiation Riemann of 30.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In an $n$-dimensional Riemannian space $V_n$, the skew-symmetries $R_{hijk} = -R_{ihjk} = -R_{hikj}$ and pair symmetry $R_{hijk} = R_{jkhi}$ leave $\\frac{m(m+1)}{2}$ components for $m = \\frac{n(n-1)}{2}$, and the $\\binom{n}{4}$ independent algebraic Bianchi identities $R_{hijk} + R_{hjki} + R_{hkij} = 0$ reduce the maximum number of independent components to $\\frac{m(m+1)}{2} - \\binom{n}{4} = \\frac{n^2(n^2-1)}{12}$."
      },
      {
        "id": "MAT302F_2025-26_Q31",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q31.png",
        "question": "31. 32. identity—for Bianchi first curvature tensor is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For the Riemann-Christoffel curvature tensor of a torsion-free (Levi-Civita) connection, the algebraic (first) Bianchi identity is the cyclic sum over the three lower indices: $R^a_{ijk} + R^a_{jki} + R^a_{kij} = 0$, in which all partial derivative and quadratic Christoffel terms cancel pairwise by $\\Gamma^a_{rs} = \\Gamma^a_{sr}$. Options (A), (C), and (D) fail to vanish identically because of incorrect index permutations."
      },
      {
        "id": "MAT302F_2025-26_Q32",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q32.png",
        "question": "31. 32. identity—for Bianchi first curvature tensor is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The covariant curvature tensor $R_{hijk}$ is skew-symmetric in $(h,i)$ and in $(j,k)$ ($R_{hijk} = -R_{ihjk} = -R_{hikj}$) and symmetric under interchanging the first pair $(hi)$ with the second pair $(jk)$: $R_{hijk} = R_{jkhi}$. In standard tensor calculus textbooks, this block-pair symmetry is stated as $R_{hijk}$ being symmetric in the pairs of indices $hi$ and $jk$."
      },
      {
        "id": "MAT302F_2025-26_Q33",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q33.png",
        "question": "32. 33. (D) + + Rfji = O The covariant curvature tensor - R",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In this standard convention, the Ricci tensor is defined by contracting the mixed curvature tensor as $R_{ij} = R^a_{ija}$, and the scalar curvature is obtained by contracting with the reciprocal metric tensor: $R = g^{ij} R_{ij} = g^{ij} R^a_{ija}$. Thus both (A) and (B) correctly define $R$."
      },
      {
        "id": "MAT302F_2025-26_Q34",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q34.png",
        "question": "34. 35. If \"j = 0 for i *j and are unequal then (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "When $g_{ij} = 0$ for $i \\neq j$, we have $g^{ia} = 0$ for $a \\neq i$, so $\\left\\{ \\begin{matrix} i \\\\ j \\quad k \\end{matrix} \\right\\} = g^{ii}[jk,i] = \\frac{1}{2}g^{ii}\\left(\\frac{\\partial g_{ji}}{\\partial x^k} + \\frac{\\partial g_{ki}}{\\partial x^j} - \\frac{\\partial g_{jk}}{\\partial x^i}\\right)$ (no sum on $i$). Since $i, j, k$ are mutually unequal, $g_{ji} = g_{ki} = g_{jk} = 0$ identically, giving $\\left\\{ \\begin{matrix} i \\\\ j \\quad k \\end{matrix} \\right\\} = 0$."
      },
      {
        "id": "MAT302F_2025-26_Q35",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q35.png",
        "question": "1 2 ögjj axk 3xk",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Contracting Bianchi's second identity $R^a_{ijk,l} + R^a_{ikl,j} + R^a_{ilj,k} = 0$ on $a$ and $k$ gives $R_{ij,l} - R_{il,j} + R^a_{ilj,a} = 0$. Raising $i$ and contracting with $l$ via $g^{il}$ (using $g^{il}_{,k} = 0$ and pair symmetry of $R_{bilj}$) yields $2R^a_{j,a} - R_{,j} = 0$, so $R^a_{j,a} = \\frac{1}{2}\\frac{\\partial R}{\\partial x^j}$ with matching free index $j$."
      },
      {
        "id": "MAT302F_2025-26_Q36",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q36.png",
        "question": "1 2 35. (D) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In tensor form, $\\operatorname{div}(\\psi \\nabla \\phi) = (\\psi g^{ij}\\phi_{,j})_{,i} = \\psi g^{ij}\\phi_{,ji} + g^{ij}\\phi_{,j}\\psi_{,i}$ (using Ricci's lemma $g^{ij}_{,i} = 0$). Since $g^{ij}\\phi_{,ji} = \\nabla^2 \\phi$ and $g^{ij}\\phi_{,j}\\psi_{,i} = \\nabla \\phi \\cdot \\nabla \\psi$, we get $\\operatorname{div}(\\psi \\nabla \\phi) = \\psi \\nabla^2 \\phi + \\nabla \\phi \\cdot \\nabla \\psi$."
      },
      {
        "id": "MAT302F_2025-26_Q37",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q37.png",
        "question": "37- ö If Vi are components of a vector 13 then components of curl 13 are : curl ö • (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a covariant vector with components $v_i$, the curl tensor is defined as $v_{i,j} - v_{j,i} = (\\partial_j v_i - \\Gamma^k_{ij} v_k) - (\\partial_i v_j - \\Gamma^k_{ji} v_k)$. Because the Christoffel symbols are symmetric ($\\Gamma^k_{ij} = \\Gamma^k_{ji}$), the connection terms cancel, leaving $\\partial_j v_i - \\partial_i v_j$."
      },
      {
        "id": "MAT302F_2025-26_Q38",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q38.png",
        "question": "37- ö If Vi are components of a vector 13 then components of curl 13 are : curl ö • (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Skew-symmetry in $(h,i)$ and in $(j,k)$ together with pair symmetry $R_{hijk} = R_{jkhi}$ reduces the $n^4$ components of $R_{hijk}$ to $\\frac{m(m+1)}{2}$, where $m = \\frac{n(n-1)}{2}$, and the cyclic identity $R_{hijk} + R_{hjki} + R_{hkij} = 0$ imposes $\\binom{n}{4}$ additional independent linear constraints. Thus the maximum number of independent components is $\\frac{m(m+1)}{2} - \\binom{n}{4} = \\frac{n^2(n^2-1)}{12}$."
      },
      {
        "id": "MAT302F_2025-26_Q39",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q39.png",
        "question": "39. n2(n2+1) (D) 12 The volume of ghj@hj — gttk go)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using $g^{hj} g_{hj} = \\delta^h_h = n$ and $g^{hj} g_{hk} = \\delta^j_k$ in $n$-dimensional space, we obtain $g^{hj}(g_{hj} g_{ik} - g_{hk} g_{ij}) = (g^{hj} g_{hj}) g_{ik} - (g^{hj} g_{hk}) g_{ij} = n g_{ik} - \\delta^j_k g_{ij} = (n - 1) g_{ik}$."
      },
      {
        "id": "MAT302F_2025-26_Q40",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q40.png",
        "question": "40. 41. 40. If go is a•ymtnetric oyariant tensor of order 2 suc that",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a nonsingular symmetric matrix $[g_{ij}]$ with determinant $g = |g_{ij}| \\neq 0$, its inverse $[g^{ij}]$ satisfies $g^{ij} g_{jk} = \\delta^i_k$ and is given by $g^{ij} = \\frac{1}{g}(\\text{cofactor of } g_{ji} \\text{ in } g) = \\frac{1}{g}(\\text{cofactor of } g_{ij} \\text{ in } g)$ since $g_{ij} = g_{ji}$."
      },
      {
        "id": "MAT302F_2025-26_Q41",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q41.png",
        "question": "(D) — — (cofactor of gtj inguy¯ 41. The inner product of two tensors 41. -O_ of type (r, s) and (p, q) -Isa",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The outer product of two tensors of types $(r, s)$ and $(p, q)$ is a tensor of type $(r+p, s+q)$. Taking an inner product means forming the outer product and contracting one contravariant index of one tensor with one covariant index of the other, which reduces both the contravariant and covariant orders by $1$, yielding a tensor of type $(r+p-1, s+q-1)$."
      },
      {
        "id": "MAT302F_2025-26_Q42",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q42.png",
        "question": "(cofactor of go ingiJ) 41. -1) -1) 42.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a tensor of type $(r, s)$, the total order is $r + s$. One contraction equates one contravariant index with one covariant index and sums over it, giving a tensor of type $(r-1, s-1)$ whose order is $(r-1) + (s-1) = (r+s) - 2$, so the order is reduced by $2$ (Two)."
      },
      {
        "id": "MAT302F_2025-26_Q43",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q43.png",
        "question": "43. 44. 43. k t In the k expression AkBjkj is the: (A) Dummy index",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the single-term Cartesian tensor expression $A_k B_{jk, j}$, the index $k$ appears twice (once in $A_k$ and once in $B_{jk, j}$), so summation over $k$ is implied by the Einstein summation convention. An index repeated twice in a term is a dummy index."
      },
      {
        "id": "MAT302F_2025-26_Q44",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q44.png",
        "question": "43. 44. 43. k t In the k expression AkBjkj is the: (A) Dummy index",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Under the Einstein summation convention, an index occurring only once in a given term/expression is not summed over and ranges independently over $1, 2, \\dots, n$; it is called a free index."
      },
      {
        "id": "MAT302F_2025-26_Q45",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q45.png",
        "question": "44. 45. (C) Both (A) and (B) (D) None of these A index occurring only once in a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Under a coordinate transformation $x^i \\mapsto \\bar{x}^i$, $\\bar{\\delta}^p_q = \\frac{\\partial \\bar{x}^p}{\\partial x^i} \\frac{\\partial x^j}{\\partial \\bar{x}^q} \\delta^i_j = \\frac{\\partial \\bar{x}^p}{\\partial \\bar{x}^q} = \\delta^p_q$, which is the transformation law of a mixed tensor with $1$ contravariant index and $1$ covariant index, i.e., type $(1, 1)$."
      },
      {
        "id": "MAT302F_2025-26_Q46",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q46.png",
        "question": "45. 46. (D) None of these Kronecker deltas öi 45.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since the coordinate variables $x^1, x^2, x^3$ are independent, $\\frac{\\partial x^i}{\\partial x^j} = 1$ if $i = j$ and $0$ if $i \\neq j$, which by definition is the Kronecker delta $\\delta^i_j$."
      },
      {
        "id": "MAT302F_2025-26_Q47",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q47.png",
        "question": "(A) (B) (C) (D) 48.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Interchanging $i$ and $j$ gives $a_{ji} = n^j n^i$. Since scalar multiplication is commutative ($n^j n^i = n^i n^j = a_{ij}$ for all $i, j$), $a_{ij} = a_{ji}$, so $a_{ij}$ is symmetric."
      },
      {
        "id": "MAT302F_2025-26_Q48",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q48.png",
        "question": "(A) (B) (C) (D) 48.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Contracting $\\left\\{\\begin{matrix} k \\\\ i \\ j \\end{matrix}\\right\\} = \\frac{1}{2} g^{kl}\\left(\\frac{\\partial g_{il}}{\\partial x^j} + \\frac{\\partial g_{jl}}{\\partial x^i} - \\frac{\\partial g_{ij}}{\\partial x^l}\\right)$ over $k = i$ cancels the last two terms by symmetry of $g^{il}$ and $g_{jl}$, leaving $\\left\\{\\begin{matrix} i \\\\ i \\ j \\end{matrix}\\right\\} = \\frac{1}{2} g^{il} \\frac{\\partial g_{il}}{\\partial x^j} = \\frac{1}{2g} \\frac{\\partial g}{\\partial x^j} = \\frac{\\partial}{\\partial x^j}(\\log \\sqrt{g})$, with free index $j$."
      },
      {
        "id": "MAT302F_2025-26_Q49",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q49.png",
        "question": "48. None of these The value of Christoffel symbol is -27 (log a)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In $3$-dimensional Euclidean space referred to rectangular Cartesian coordinates, the metric tensor components are constant ($g_{ij} = \\delta_{ij}$), so all partial derivatives $\\frac{\\partial g_{ab}}{\\partial x^c} = 0$. Therefore every Christoffel symbol of the second kind vanishes identically: $\\left\\{\\begin{matrix} i \\\\ j \\ k \\end{matrix}\\right\\} = 0$."
      },
      {
        "id": "MAT302F_2025-26_Q50",
        "year": "2025-26",
        "course_code": "MAT302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT302F/2025-26/Q50.png",
        "question": "Scalar curvature' is obtained,-by contracting ' (A) (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The scalar curvature (Ricci scalar) $R$ is obtained by contracting the Ricci tensor (via the inverse metric, $R = g^{ij} R_{ij} = R^i{}_i$). By contrast, contracting the Riemann tensor once gives the Ricci tensor, contracting the metric gives the dimension $n$, and contracting the Einstein tensor gives $\\left(1 - \\frac{n}{2}\\right)R$."
      }
    ]
  },
  "MAT303F_2023-24": {
    "id": "MAT303F_2023-24",
    "name": "MAT303F: Differential Geometry (2023-24)",
    "course_code": "MAT303F",
    "course_title": "Differential Geometry",
    "subject": "Mathematics",
    "year": "2023-24",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/-EeWR6O-ThE?si=I8fSUk7YzQkp3_vH",
        "yt_id": "-EeWR6O-ThE"
      }
    ],
    "questions": [
      {
        "id": "MAT303F_2023-24_Q1",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q01.png",
        "question": "10. (B) (D) The x",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The osculating plane at a point $x^i(s)$ of a curve (where $\\kappa \\neq 0$) passes through $x^i$ and is spanned by the tangent vector $t^i = x^{\\prime i}$ and the principal normal direction $x^{\\prime\\prime i} = \\kappa n^i$. Consequently, for any point $X^i$ on the plane, the vector $X^i - x^i$ is coplanar with $x^{\\prime j}$ and $x^{\\prime\\prime k}$, so their scalar triple product vanishes: $\\epsilon_{ijk}(X^i - x^i)x^{\\prime j}x^{\\prime\\prime k} = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q2",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q02.png",
        "question": "equation ot' osculating plane at the point xi of the curve xi(s) is : (B) (X' —xi)x'i -O (D) (Xi +xi)x'/",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Let $\\mathbf{a}$ be a constant unit vector along the fixed line, so $\\cos\\theta = \\mathbf{t}\\cdot\\mathbf{a}$ and $\\cos\\phi = \\mathbf{b}\\cdot\\mathbf{a}$. Differentiating with respect to arc length $s$ and applying the Serret-Frenet equations $\\mathbf{t}' = K\\mathbf{n}$ and $\\mathbf{b}' = -\\tau\\mathbf{n}$ (matching the sign convention in Q5) gives $-\\sin\\theta\\,\\frac{d\\theta}{ds} = K(\\mathbf{n}\\cdot\\mathbf{a})$ and $-\\sin\\phi\\,\\frac{d\\phi}{ds} = -\\tau(\\mathbf{n}\\cdot\\mathbf{a})$, whose ratio (for $\\mathbf{n}\\cdot\\mathbf{a} \\neq 0$) is $\\frac{\\sin\\theta}{\\sin\\phi}\\frac{d\\theta}{d\\phi} = -\\frac{K}{\\tau}$."
      },
      {
        "id": "MAT303F_2023-24_Q3",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q03.png",
        "question": "equation of osculating plane at the point t = I Of a curve r = (3 a t, 3 b t2,c t3) is: (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using the Serret-Frenet equations $\\mathbf{t}' = K\\mathbf{p}$, $\\mathbf{p}' = \\tau\\mathbf{b} - K\\mathbf{t}$, and $\\mathbf{b}' = -\\tau\\mathbf{p}$, we obtain $\\mathbf{b}'' = K\\tau\\mathbf{t} - \\tau'\\mathbf{p} - \\tau^2\\mathbf{b}$ and $\\mathbf{b}''' = (K'\\tau + 2K\\tau')\\mathbf{t} + (K^2\\tau - \\tau'' + \\tau^3)\\mathbf{p} - 3\\tau\\tau'\\mathbf{b}$. Hence $\\mathbf{b}' \\times \\mathbf{b}'' = \\tau^3\\mathbf{t} + K\\tau^2\\mathbf{b}$, and dotting with $\\mathbf{b}'''$ yields $\\epsilon_{ijk}b^{\\prime i}b^{\\prime\\prime j}b^{\\prime\\prime\\prime k} = \\tau^3(K'\\tau - K\\tau') = \\tau^5 \\frac{d}{ds}\\left(\\frac{K}{\\tau}\\right)$."
      },
      {
        "id": "MAT303F_2023-24_Q4",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q04.png",
        "question": "Through any two point on the surface how many geodesics can pass ? The equation of evaluate Cl of given curve C is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In standard B.Sc. Differential Geometry textbooks, this refers to the local uniqueness property that through two sufficiently close points on a smooth surface (in a geodesically convex neighborhood) there passes $1$ unique geodesic. (Globally on surfaces such as a sphere or cylinder, multiple or infinitely many geodesics can join two points, e.g. antipodal points on a sphere.)"
      },
      {
        "id": "MAT303F_2023-24_Q5",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q05.png",
        "question": "(A) (B) (C) (D) 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Writing a point on the evolute $C_1$ as $x_1^i = x^i + \\lambda p^i + \\mu b^i$ (normal to $t^i$), its tangent $\\frac{dx_1^i}{ds} = (1-\\lambda K)t^i + (\\lambda'-\\mu\\tau)p^i + (\\mu'+\\lambda\\tau)b^i$ must be parallel to $x_1^i - x^i = \\lambda p^i + \\mu b^i$. Vanishing of the $t^i$-component gives $\\lambda = 1/K = P$ (radius of curvature $\\rho$), and proportionality of the $p^i$ and $b^i$ components for $u = \\mu/P$ gives $\\frac{-u'}{1+u^2} = \\tau$, integrating to $u = \\cot(\\int \\tau\\,ds + c)$ and yielding $x_1^i = x^i + Pp^i + P\\cot(\\int \\tau\\,ds + c)b^i$."
      },
      {
        "id": "MAT303F_2023-24_Q6",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q06.png",
        "question": "6. x1 = xl + P cot r ds) pi + cbi The equation of an involute Cl of given curve C is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "An involute $C_1$ of $C$ lies on the tangent lines of $C$, so $x_1^i = x^i + \\lambda(s)t^i$, and cuts these tangents orthogonally, requiring $\\frac{dx_1^i}{ds} \\cdot t_i = 0$. Since $\\frac{dx_1^i}{ds} = (1+\\lambda'(s))t^i + \\lambda(s)Kp^i$ and $t^i p_i = 0$, $t^i t_i = 1$, orthogonality gives $1 + \\lambda'(s) = 0 \\implies \\lambda(s) = c - s$, hence $x_1^i = x^i + (c-s)t^i$."
      },
      {
        "id": "MAT303F_2023-24_Q7",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q07.png",
        "question": "8. The length of the circular helix xl = acost,x2 = asin t,x3 = bt from (d, O, O) to (a, O, 2mb) is : The torsion T for the curve",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The points $(a,0,0)$ and $(a,0,2\\pi b)$ correspond to parameter values $t = 0$ and $t = 2\\pi$ (for $b \\neq 0$). Since $\\dot{\\mathbf{x}}(t) = (-a\\sin t, a\\cos t, b)$ has constant speed $\\|\\dot{\\mathbf{x}}(t)\\| = \\sqrt{a^2 + b^2}$, the arc length is $\\int_0^{2\\pi} \\sqrt{a^2+b^2}\\,dt = 2\\pi\\sqrt{a^2+b^2}$."
      },
      {
        "id": "MAT303F_2023-24_Q8",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q08.png",
        "question": "8. The length of the circular helix xl = acost,x2 = asin t,x3 = bt from (d, O, O) to (a, O, 2mb) is : The torsion T for the curve",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Because $x^3 = b$ is constant, the curve is a circle of radius $a > 0$ lying entirely in the plane $x^3 = b$. Therefore $\\dot{x}^3 = \\ddot{x}^3 = \\dddot{x}^3 = 0$, so $[\\dot{\\mathbf{x}}, \\ddot{\\mathbf{x}}, \\dddot{\\mathbf{x}}] = 0$ while $\\|\\dot{\\mathbf{x}} \\times \\ddot{\\mathbf{x}}\\| = a^2 > 0$, giving $\\tau = 0$ (every plane curve has zero torsion)."
      },
      {
        "id": "MAT303F_2023-24_Q9",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q09.png",
        "question": "2. equation ot' osculating plane at the point xi of the curve is : (B) (X' —xi)x x",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By Lancret's theorem, a space curve has a constant ratio of curvature to torsion ($\\kappa/\\tau = \\text{const}$) if and only if it is a general (cylindrical) helix. It does not have to be a circular helix (which requires both $\\kappa$ and $\\tau$ to be separately constant) nor a circle (which has $\\tau = 0$), so (B), (C), and (D) are false."
      },
      {
        "id": "MAT303F_2023-24_Q10",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q10.png",
        "question": "(B) (C) 10. (C) (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Differentiating $\\mathbf{x}(t) = (a\\cos t, a\\sin t, at\\tan\\alpha)$ gives $\\dot{\\mathbf{x}} = (-a\\sin t, a\\cos t, a\\tan\\alpha)$ with $\\|\\dot{\\mathbf{x}}\\| = a\\sec\\alpha$ (for $a > 0, \\cos\\alpha > 0$) and $\\ddot{\\mathbf{x}} = (-a\\cos t, -a\\sin t, 0)$. Since $\\|\\dot{\\mathbf{x}} \\times \\ddot{\\mathbf{x}}\\| = \\|(a^2\\sin t\\tan\\alpha, -a^2\\cos t\\tan\\alpha, a^2)\\| = a^2\\sec\\alpha$, the curvature is $k = \\frac{\\|\\dot{\\mathbf{x}} \\times \\ddot{\\mathbf{x}}\\|}{\\|\\dot{\\mathbf{x}}\\|^3} = \\frac{a^2\\sec\\alpha}{a^3\\sec^3\\alpha} = \\frac{1}{a}\\cos^2\\alpha$."
      },
      {
        "id": "MAT303F_2023-24_Q11",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q11.png",
        "question": "The vectors X1 and X2 are tangential to the parametric curve u2 = c2 and 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For coordinate tangent vectors $X_1 = \\partial \\mathbf{r}/\\partial u^1$ (along $u^2 = c^2$) and $X_2 = \\partial \\mathbf{r}/\\partial u^2$ (along $u^1 = c^1$), the metric components are $g_{11} = X_1 \\cdot X_1$, $g_{22} = X_2 \\cdot X_2$, and $g_{12} = X_1 \\cdot X_2$. Thus the angle $\\theta \\in (0, \\pi)$ between them satisfies $\\cos \\theta = \\frac{X_1 \\cdot X_2}{\\|X_1\\|\\,\\|X_2\\|} = \\frac{g_{12}}{\\sqrt{g_{11} g_{22}}}$."
      },
      {
        "id": "MAT303F_2023-24_Q12",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q12.png",
        "question": "The vectors X1 and X2 are tangential to the parametric curve u2 = c2 and 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By definition, for non-zero curvature $\\kappa$ (denoted here by $K$), the radius of curvature $\\rho$ (denoted here by $P$) is the reciprocal of the curvature, giving $P = \\frac{1}{K}$."
      },
      {
        "id": "MAT303F_2023-24_Q13",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q13.png",
        "question": "I I 912 g22 (D) cos 9 =",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A one-parameter family of curves $f(u^1, u^2) = c$ on a surface $x^i = x^i(u^\\alpha)$ satisfies a homogeneous first-order Pfaffian differential equation $A_\\alpha\\, du^\\alpha = A_1\\, du^1 + A_2\\, du^2 = 0$. Options (A)–(C) are also tensorially invalid because the LHS is a scalar invariant (no free indices) whereas the RHS has two free covariant indices $\\alpha, \\beta$."
      },
      {
        "id": "MAT303F_2023-24_Q14",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q14.png",
        "question": "A tens.y on the surface are 15. (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition, the second fundamental tensor of a surface $x^i = x^i(u^\\alpha)$ in Euclidean 3-space is $d_{\\alpha\\beta} = \\mathbf{N} \\cdot \\mathbf{x}_{,\\alpha\\beta} = N_i\\, x^i_{,\\alpha\\beta}$ (following from Gauss's formula $x^i_{,\\alpha\\beta} = d_{\\alpha\\beta} N^i$ and $N_i N^i = 1$). In rectangular Cartesian coordinates $x^i$, $N_i = N^i$, giving the intended textbook formula $d_{\\alpha\\beta} = N^i\\, x^i_{,\\alpha\\beta}$."
      },
      {
        "id": "MAT303F_2023-24_Q15",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q15.png",
        "question": "A tens.y on the surface are 15. (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The second fundamental tensor $d_{\\alpha\\beta} = N_i\\, x^i_{,\\alpha\\beta}$ has two covariant (lower) surface indices $\\alpha, \\beta$, so it is a covariant tensor of order two. Moreover, since $x^i_{,\\alpha\\beta} = x^i_{,\\beta\\alpha}$ (mixed partial derivatives commute and Christoffel symbols are symmetric in their lower indices), $d_{\\alpha\\beta} = d_{\\beta\\alpha}$, so it is symmetric."
      },
      {
        "id": "MAT303F_2023-24_Q16",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q16.png",
        "question": "6. covariant tensor of order Ihe curve r(t) = (cos + t3j +t5/3 k, —oo < t < 00 belongs to : 16.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The first derivative $\\mathbf{r}'(t) = (-\\sin t)\\mathbf{i} + 3t^2\\mathbf{j} + \\frac{5}{3} t^{2/3}\\mathbf{k}$ exists (with $\\mathbf{r}'(0) = \\mathbf{0}$) and is continuous for all $t \\in (-\\infty, \\infty)$, so $\\mathbf{r}(t) \\in C^1$ on $(-\\infty, \\infty)$. However, the second derivative of the third component, $\\frac{10}{9} t^{-1/3}$, does not exist at $t = 0$, so the curve does not belong to $C^2$ on $(-\\infty, \\infty)$."
      },
      {
        "id": "MAT303F_2023-24_Q17",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q17.png",
        "question": "17 I - (u2)2), The differential equation For the surface xl = ul, x2 = u",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The coordinate tangent vectors are $\\frac{\\partial x^i}{\\partial u^1} = (1, 0, 2u^1)$ and $\\frac{\\partial x^i}{\\partial u^2} = (0, 1, -2u^2)$. Therefore, $g_{12} = \\sum_{i=1}^3 \\frac{\\partial x^i}{\\partial u^1} \\frac{\\partial x^i}{\\partial u^2} = (1)(0) + (0)(1) + (2u^1)(-2u^2) = -4u^1 u^2$."
      },
      {
        "id": "MAT303F_2023-24_Q18",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q18.png",
        "question": "17 I - (u2)2), The differential equation For the surface xl = ul, x2 = u",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For an arc-length-parametrized curve $u^\\alpha(s)$ on $x^i = x^i(u^\\alpha)$, the tangential component of the acceleration $\\frac{d^2 x^i}{ds^2}$ is the intrinsic covariant acceleration $\\frac{\\delta}{ds}\\left(\\frac{du^\\alpha}{ds}\\right) = \\frac{d^2 u^\\alpha}{ds^2} + \\left\\{ \\begin{matrix} \\alpha \\\\ \\beta\\gamma \\end{matrix} \\right\\} \\frac{du^\\beta}{ds} \\frac{du^\\gamma}{ds}$. A geodesic has zero geodesic curvature (vanishing tangential acceleration), yielding (B)."
      },
      {
        "id": "MAT303F_2023-24_Q19",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q19.png",
        "question": "I (C) ul — 4u2 (D) —4u1u2 The differential equation of geodesic on a surface xi = xi(ua)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Writing $z = \\ln(\\cos y) - \\ln(\\cos x)$ with $u^1 = x, u^2 = y$ gives $p = \\tan x$, $q = -\\tan y$, $r = 1 + p^2$, $s = 0$, and $t = -(1 + q^2)$. Since $g^{\\alpha\\beta} d_{\\alpha\\beta} = \\frac{(1+q^2)r - 2pqs + (1+p^2)t}{(1+p^2+q^2)^{3/2}}$, substituting these gives $\\frac{(1+q^2)(1+p^2) - (1+p^2)(1+q^2)}{(1+p^2+q^2)^{3/2}} = 0$ (Scherk's minimal surface)."
      },
      {
        "id": "MAT303F_2023-24_Q20",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q20.png",
        "question": "(B) (C) d2ua (D) ds2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "On a 2D surface with metric determinant $g = \\det(g_{\\alpha\\beta}) > 0$, the covariant Levi-Civita tensor is $e_{\\alpha\\beta} = \\sqrt{g}\\,\\epsilon_{\\alpha\\beta}$, where $\\epsilon_{\\alpha\\beta}$ (and $\\epsilon^{\\alpha\\beta}$) denotes the permutation symbol ($\\pm 1, 0$). Raising both indices via $g^{\\alpha\\gamma} g^{\\beta\\delta}$ introduces $\\det(g^{\\alpha\\beta}) = 1/g$, yielding the contravariant tensor $e^{\\alpha\\beta} = \\frac{\\epsilon^{\\alpha\\beta}}{\\sqrt{g}}$."
      },
      {
        "id": "MAT303F_2023-24_Q21",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q21.png",
        "question": "22. 23. The equation of plane three at the with the curve x = t' — I,",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "On a 2-dimensional surface, the covariant and contravariant permutation tensors are $e_{\\alpha\\beta} = \\epsilon_{\\alpha\\beta}\\sqrt{g}$ and $e^{\\alpha\\beta} = \\frac{1}{\\sqrt{g}}\\epsilon^{\\alpha\\beta}$. Contracting them over $\\alpha,\\beta \\in \\{1,2\\}$ yields $e^{\\alpha\\beta}e_{\\alpha\\beta} = \\epsilon^{\\alpha\\beta}\\epsilon_{\\alpha\\beta} = (1)(1) + (-1)(-1) = 2$, so both (A) and (B) are correct."
      },
      {
        "id": "MAT303F_2023-24_Q22",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q22.png",
        "question": "22. 23. The equation of plane three at the with the curve x = t' — I,",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The origin $(0,0,0)$ on the curve corresponds to $t = 1$. At $t=1$, $\\mathbf{r}'(1) = (4, 3, 2)$ and $\\mathbf{r}''(1) = (12, 6, 2)$, so the osculating plane (three-point contact) is $\\det[\\mathbf{r}, \\mathbf{r}'(1), \\mathbf{r}''(1)] = 0$, which expands to $-6x + 16y - 12z = 0$, or $3x - 8y + 6z = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q23",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q23.png",
        "question": "(B) (C) 3x — 8y + 6z = O 3x — y + 6z = O (D) 3x+y+6z=O",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the Serret-Frenet formulae for a space curve parametrized by arc length $s$ with unit tangent $t^i$, principal normal $p^i$, binormal $b^i$, curvature $k$, and torsion $\\tau$, we have $t'^i = k p^i$, $p'^i = \\tau b^i - k t^i$, and $b'^i = -\\tau p^i$. Thus all three statements (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2023-24_Q24",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q24.png",
        "question": "TIE Gaussian curvature K of tbe surface is (B) The Wetngarten equation of the surface xl x'(u0) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The Gaussian curvature $K$ of a surface is the ratio of the determinant of the second fundamental tensor $d_{\\alpha\\beta}$ to the determinant of the first fundamental tensor $g_{\\alpha\\beta}$, namely $K = \\frac{\\det(d_{\\alpha\\beta})}{\\det(g_{\\alpha\\beta})} = \\frac{d_{11} d_{22} - d_{12}^2}{g_{11} g_{22} - g_{12}^2}$."
      },
      {
        "id": "MAT303F_2023-24_Q25",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q25.png",
        "question": "TIE Gaussian curvature K of tbe surface is (B) The Wetngarten equation of the surface xl x'(u0) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $N_i N^i = 1$, $N^i_{,\\alpha}$ lies in the tangent plane: $N^i_{,\\alpha} = A_\\alpha^\\beta x^i_{,\\beta}$. Differentiating $N_i x^i_{,\\gamma} = 0$ gives $N_{i,\\alpha} x^i_{,\\gamma} = -N_i x^i_{,\\alpha\\gamma} = -d_{\\alpha\\gamma}$, so $A_\\alpha^\\beta g_{\\beta\\gamma} = -d_{\\alpha\\gamma}$, and contracting with $g^{\\gamma\\beta}$ yields Weingarten's equation $N^i_{,\\alpha} = -d_{\\alpha\\gamma} g^{\\gamma\\beta} x^i_{,\\beta}$."
      },
      {
        "id": "MAT303F_2023-24_Q26",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q26.png",
        "question": "The N' ea = —day gr' Gauss equation of thc surface x' = xl(ua) is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Differentiating $x^i_{,\\alpha} x_{i,\\gamma} = g_{\\alpha\\gamma}$ covariantly shows that $x^i_{,\\alpha\\beta}$ is orthogonal to the tangent vectors $x^i_{,\\gamma}$ and therefore parallel to the unit normal $N^i$, giving Gauss's equation $x^i_{,\\alpha\\beta} = d_{\\alpha\\beta} N^i$ where $d_{\\alpha\\beta} = N_i x^i_{,\\alpha\\beta}$."
      },
      {
        "id": "MAT303F_2023-24_Q27",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q27.png",
        "question": "The N' ea = —day gr' Gauss equation of thc surface x' = xl(ua) is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A connected surface is a plane if and only if its unit normal $N^i$ is constant, i.e., $N^i_{,\\alpha} = 0$. By the Weingarten equation $N^i_{,\\alpha} = -d_{\\alpha\\gamma} g^{\\gamma\\beta} x^i_{,\\beta}$ and the linear independence of $x^i_{,\\beta}$, this holds if and only if $d_{\\alpha\\beta} = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q28",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q28.png",
        "question": "28. Let ,4gdu0 O be the equation of filmily of ourveg lying on the gurfgce xt xl(ud) (l l, 2, 3; a 1,2), Then the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A tangent displacement $\\delta u^\\alpha$ along the family $A_\\alpha \\delta u^\\alpha = 0$ is proportional to $\\epsilon^{\\alpha\\gamma} A_\\gamma$ since $A_\\alpha \\epsilon^{\\alpha\\gamma} A_\\gamma = 0$. Orthogonality with the trajectory direction $du^\\beta$ requires $g_{\\alpha\\beta} \\delta u^\\alpha du^\\beta = 0$, giving $\\epsilon^{\\alpha\\gamma} g_{\\alpha\\beta} A_\\gamma du^\\beta = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q29",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q29.png",
        "question": "uff4Ø (A) dug O (P,) dug O (C) dur O 29.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "With radii of curvature $\\rho = 1/\\kappa$ and torsion $\\sigma = 1/\\tau$, Serret-Frenet gives $\\rho x''^i = n^i$ and $\\sigma n'^i = b^i - \\frac{\\sigma}{\\rho} x'^i$. Differentiating $\\sigma (\\rho x''^i)' + \\frac{\\sigma}{\\rho} x'^i = b^i$ with respect to $s$ yields $b'^i = -\\frac{1}{\\sigma} n^i = -\\frac{\\rho}{\\sigma} x''^i$, so adding $\\frac{\\rho}{\\sigma} x''^i$ gives $0$."
      },
      {
        "id": "MAT303F_2023-24_Q30",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q30.png",
        "question": "(D) dug O 200 O. dur duo O The value of the difTcrcntiaJ",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a curve parametrized by arc length $s$ in Euclidean $\\mathbb{R}^3$, $x''^i = \\frac{d^2 x^i}{ds^2} = K p^i$, where $p^i$ is the unit principal normal ($p^i p^i = 1$) and $K \\ge 0$ is the curvature. Contracting gives $x''^i x''^i = K^2$, so $K = \\sqrt{x''^i x''^i}$."
      },
      {
        "id": "MAT303F_2023-24_Q31",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q31.png",
        "question": "The curve given by r = (acosu,asinu,f(u)) shall be plane curve, then the function f (u) is equal to : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A space curve $\\mathbf{r}(u)$ is planar if and only if $[\\mathbf{r}', \\mathbf{r}'', \\mathbf{r}'''] = 0$. Computing $\\mathbf{r}' = (-a\\sin u, a\\cos u, f'(u))$, $\\mathbf{r}'' = (-a\\cos u, -a\\sin u, f''(u))$, and $\\mathbf{r}''' = (a\\sin u, -a\\cos u, f'''(u))$ yields $[\\mathbf{r}', \\mathbf{r}'', \\mathbf{r}'''] = a^2(f'''(u) + f'(u)) = 0$, whose general solution (for $a \\neq 0$) is $f(u) = C_1 + C_2 \\cos u + C_3 \\sin u$."
      },
      {
        "id": "MAT303F_2023-24_Q32",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q32.png",
        "question": "(D) sinu The first fundamental form of surface xi = xi(ua) is : ds2 = dua duß A",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a surface $x^i = x^i(u^\\alpha)$ ($\\alpha = 1, 2$; $i = 1, 2, 3$) in $\\mathbb{R}^3$, the squared arc-length element is $ds^2 = \\delta_{ij} dx^i dx^j = \\delta_{ij} \\frac{\\partial x^i}{\\partial u^\\alpha}\\frac{\\partial x^j}{\\partial u^\\beta} du^\\alpha du^\\beta = g_{\\alpha\\beta} du^\\alpha du^\\beta$. Options (C) and (D) erroneously write $ds$ instead of $ds^2$, and (A) omits the metric tensor $g_{\\alpha\\beta}$."
      },
      {
        "id": "MAT303F_2023-24_Q33",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q33.png",
        "question": "33 Where a,ß = 1, 2 and i = 1, 2,3 1 1 For the surface x",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By definition, $g_{22} = \\sum_{i=1}^3 \\left(\\frac{\\partial x^i}{\\partial u^2}\\right)^2$. Since $\\frac{\\partial x^1}{\\partial u^2} = -a\\cos u^1 \\sin u^2$, $\\frac{\\partial x^2}{\\partial u^2} = -a\\sin u^1 \\sin u^2$, and $\\frac{\\partial x^3}{\\partial u^2} = a\\cos u^2$, we obtain $g_{22} = a^2\\sin^2 u^2(\\cos^2 u^1 + \\sin^2 u^1) + a^2\\cos^2 u^2 = a^2$."
      },
      {
        "id": "MAT303F_2023-24_Q34",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q34.png",
        "question": "and sufficient condition for the curve to be a straight line is that the curvature K at all points of the curve is 95.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the Serret–Frenet formula $\\mathbf{t}'(s) = K\\mathbf{n}$, a curve has constant unit tangent vector $\\mathbf{t}(s)$ (i.e., $\\mathbf{r}(s) = \\mathbf{a} + s\\mathbf{b}$, a straight line) if and only if $\\mathbf{t}'(s) = \\mathbf{0}$, which holds if and only if the curvature $K = 0$ at every point of the curve."
      },
      {
        "id": "MAT303F_2023-24_Q35",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q35.png",
        "question": "and sufficient condition for the curve to be a straight line is that the curvature K at all points of the curve is 95.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In rectangular Cartesian coordinates with arc-length parameter $s$, the Serret–Frenet formulas give $\\mathbf{x}' = \\mathbf{t}$, $\\mathbf{x}'' = k\\mathbf{n}$, and $\\mathbf{x}''' = (k\\mathbf{n})' = -k^2\\mathbf{t} + k'\\mathbf{n} + k\\tau\\mathbf{b}$. Hence the scalar triple product $\\epsilon_{ijk} x'^i x''^j x'''^k = [\\mathbf{x}', \\mathbf{x}'', \\mathbf{x}'''] = k^2\\tau [\\mathbf{t}, \\mathbf{n}, \\mathbf{b}] = k^2\\tau$."
      },
      {
        "id": "MAT303F_2023-24_Q36",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q36.png",
        "question": "usual meaning. The value of Eijk t'i t\"'k is equal to : (C) 36.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using the Serret–Frenet equations ($\\mathbf{t}' = k\\mathbf{n}$, $\\mathbf{n}' = \\tau\\mathbf{b} - k\\mathbf{t}$, $\\mathbf{b}' = -\\tau\\mathbf{n}$), we have $\\mathbf{t}' = k\\mathbf{n}$, $\\mathbf{t}'' = -k^2\\mathbf{t} + k'\\mathbf{n} + k\\tau\\mathbf{b}$, and $\\mathbf{t}''' = -3kk'\\mathbf{t} + (k'' - k^3 - k\\tau^2)\\mathbf{n} + (2k'\\tau + k\\tau')\\mathbf{b}$. Computing the scalar triple product gives $\\epsilon_{ijk} t'^i t''^j t'''^k = [\\mathbf{t}', \\mathbf{t}'', \\mathbf{t}'''] = -k\\big((-k^2)(2k'\\tau + k\\tau') - (k\\tau)(-3kk')\\big) = k^4\\tau' - k^3 k'\\tau = k^5\\frac{d}{ds}\\left(\\frac{\\tau}{k}\\right)$."
      },
      {
        "id": "MAT303F_2023-24_Q37",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q37.png",
        "question": "37. The equation of tangent plane to the surface z = x2 + Y2 at the point (I, —I, 2) is . (D) 2x—y— 2z—2 = O 086 The point P(xi) on the surface",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Write the surface as $F(x, y, z) = x^2 + y^2 - z = 0$. At $(1, -1, 2)$, the gradient is $\\nabla F(1, -1, 2) = (2x, 2y, -1)|_{(1,-1,2)} = (2, -2, -1)$, so the tangent plane is $2(x - 1) - 2(y + 1) - (z - 2) = 0$, which simplifies to $2x - 2y - z - 2 = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q38",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q38.png",
        "question": "37. The equation of tangent plane to the surface z = x2 + Y2 at the point (I, —I, 2) is . (D) 2x—y— 2z—2 = O 086 The point P(xi) on the surface",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A point $P$ on the parametric surface $x^i = x^i(u^\\alpha)$ in $\\mathbb{R}^3$ is regular if and only if the coordinate tangent vectors $X_1 = \\left(\\frac{\\partial x^i}{\\partial u^1}\\right)$ and $X_2 = \\left(\\frac{\\partial x^i}{\\partial u^2}\\right)$ are linearly independent, which is equivalent to $X_1 \\times X_2 \\neq 0$."
      },
      {
        "id": "MAT303F_2023-24_Q39",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q39.png",
        "question": "Where X1 = Which of the following is correct? 39. (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "At a regular point of the surface $x^i = x^i(u^\\alpha)$, the cross product $X_1 \\times X_2$ is nonzero and orthogonal to both tangent vectors $X_1$ and $X_2$, so normalizing it by $|X_1 \\times X_2|$ yields the unit surface normal vector $N^i = \\frac{X_1 \\times X_2}{|X_1 \\times X_2|}$. Options (C) and (D) lie in the tangent plane, and (B) is not a cross product."
      },
      {
        "id": "MAT303F_2023-24_Q40",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q40.png",
        "question": "S.Z¯Which ofthe following is correct? (A) (C) (D) The",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "With $g_{\\alpha\\beta} = X_\\alpha \\cdot X_\\beta$ and determinant $g = g_{11}g_{22} - g_{12}^2$, the conjugate (contravariant) metric tensor $(g^{\\alpha\\beta})$ is the inverse matrix of $(g_{\\alpha\\beta})$, namely $\\frac{1}{g}\\begin{pmatrix} g_{22} & -g_{12} \\\\ -g_{21} & g_{11} \\end{pmatrix}$. Thus $g^{11} = \\frac{X_2 \\cdot X_2}{g}$, $g^{22} = \\frac{X_1 \\cdot X_1}{g}$, and $g^{12} = g^{21} = \\frac{-X_1 \\cdot X_2}{g}$, so (A), (B), and (C) are all correct."
      },
      {
        "id": "MAT303F_2023-24_Q41",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q41.png",
        "question": "S.Z¯Which ofthe following is correct? (A) (C) (D) The",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By the Serret-Frenet formula $\\frac{d\\mathbf{b}}{ds} = -\\tau\\mathbf{n}$ (for a regular curve with $\\kappa \\neq 0$), a curve lies in a fixed plane if and only if its unit binormal vector $\\mathbf{b}$ is constant, which holds if and only if $\\tau = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q42",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q42.png",
        "question": "42. The value of Eijk when i,j,k = I, 2, 3 or 2, 3, 1 or 3, I, 2 is equal 42. 3, 1,2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The Levi-Civita (permutation) symbol $\\epsilon_{ijk}$ equals $+1$ whenever $(i, j, k)$ is an even (cyclic) permutation of $(1, 2, 3)$. Since $(1, 2, 3)$, $(2, 3, 1)$, and $(3, 1, 2)$ are all even permutations of $(1, 2, 3)$, $\\epsilon_{ijk} = 1$."
      },
      {
        "id": "MAT303F_2023-24_Q43",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q43.png",
        "question": "\"33\" For the surface the value of du is : —zab (A) 2ab",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For $\\mathbf{x}(u^1, u^2) = (a(u^1 + u^2),\\, b(u^1 - u^2),\\, u^1 u^2)$, the second fundamental form coefficient is $d_{22} = N_i \\frac{\\partial^2 x^i}{\\partial (u^2)^2}$ (since $N_i \\frac{\\partial x^i}{\\partial u^\\gamma} = 0$). Because each $x^i$ is linear in $u^2$, $\\frac{\\partial^2 \\mathbf{x}}{\\partial (u^2)^2} = (0, 0, 0)$, giving $d_{22} = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q44",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q44.png",
        "question": "\"33\" For the surface the value of du is : —zab (A) 2ab",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Using the Frenet-Serret equations $\\frac{dt^i}{ds} = \\kappa p^i$, $\\frac{dp^i}{ds} = -\\kappa t^i - \\tau b^i$, $\\frac{db^i}{ds} = \\tau p^i$ (where $p^i$ is the unit principal normal and $\\tau \\neq 0$ is constant), differentiating gives $\\frac{dx_1^i}{ds} = -\\frac{\\kappa}{\\tau} t^i$, so $\\frac{ds_1}{ds} = \\frac{\\kappa}{|\\tau|}$ and $t_1^i = -\\operatorname{sgn}(\\tau)\\, t^i$. Then $\\frac{dt_1^i}{ds_1} = -\\tau p^i$, so $c_1$ has constant curvature $\\kappa_1 = |\\tau| = \\pm \\tau$."
      },
      {
        "id": "MAT303F_2023-24_Q45",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q45.png",
        "question": "(D) For Both (A) and (B) the surface 2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Computing the tangent vectors $\\mathbf{x}_1 = (-a\\sin u^1 \\cos u^2,\\, a\\cos u^1 \\cos u^2,\\, 0)$ and $\\mathbf{x}_2 = (-a\\cos u^1 \\sin u^2,\\, -a\\sin u^1 \\sin u^2,\\, a\\cos u^2)$ yields $g_{11} = a^2\\cos^2 u^2$, $g_{12} = 0$, and $g_{22} = a^2$. Thus the metric determinant is $g = g_{11}g_{22} - g_{12}^2 = a^4 \\cos^2 u^2$."
      },
      {
        "id": "MAT303F_2023-24_Q46",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q46.png",
        "question": "The value equal to : of aibJbk is 46.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $\\epsilon_{ijk}$ is antisymmetric in $(j, k)$ while $b^j b^k$ is symmetric in $(j, k)$, their contraction vanishes: $\\epsilon_{ijk} b^j b^k = -\\epsilon_{ikj} b^k b^j = -\\epsilon_{ijk} b^j b^k = 0$, and hence $\\epsilon_{ijk} a^i b^j b^k = 0$."
      },
      {
        "id": "MAT303F_2023-24_Q47",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q47.png",
        "question": "The value equal to : of aibJbk is 46.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "At $t = 1$, $\\mathbf{r}(1) = (3a, 3b, c)$, $\\mathbf{r}'(1) = (3a, 6b, 3c)$, and $\\mathbf{r}''(1) = (0, 6b, 6c)$. Expanding $\\det(\\mathbf{x} - \\mathbf{r}(1),\\, \\mathbf{r}'(1),\\, \\mathbf{r}''(1)) = 0$ gives $18bc(x - 3a) - 18ac(y - 3b) + 18ab(z - c) = 0$, which divides through by $18abc$ (for $abc \\neq 0$) to yield $\\frac{x}{a} - \\frac{y}{b} + \\frac{z}{c} = 1$."
      },
      {
        "id": "MAT303F_2023-24_Q48",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q48.png",
        "question": "a X (D) b y",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $F(x, y, z) = xyz - 4 = 0$, the gradient at $(1, 2, 2)$ is $\\nabla F(1, 2, 2) = (yz, xz, xy)\\big|_{(1,2,2)} = (4, 2, 2)$, which is proportional to $(2, 1, 1)$. Thus the equation of the normal line at $(1, 2, 2)$ is $\\frac{x-1}{2} = \\frac{y-2}{1} = \\frac{z-2}{1}$."
      },
      {
        "id": "MAT303F_2023-24_Q49",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q49.png",
        "question": "The parametric equation of surface is : (B) (C) (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Any regular surface admits infinitely many distinct parametrizations obtained via invertible smooth parameter transformations $(u^1, u^2) \\mapsto (\\bar{u}^1, \\bar{u}^2)$ with non-zero Jacobian, so its parametric equation is not unique."
      },
      {
        "id": "MAT303F_2023-24_Q50",
        "year": "2023-24",
        "course_code": "MAT303F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2023-24/Q50.png",
        "question": "(B) (C) (D) The Unique",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The angle $\\theta$ between the parametric curves $u^2 = \\text{const}$ and $u^1 = \\text{const}$ at a regular point satisfies $\\cos\\theta = \\frac{g_{12}}{\\sqrt{g_{11} g_{22}}}$. Hence the parametric curves are orthogonal ($\\theta = \\frac{\\pi}{2}$) at the point if and only if $g_{12} = 0$."
      }
    ]
  },
  "MAT303F_2024-25": {
    "id": "MAT303F_2024-25",
    "name": "MAT303F: Differential Geometry (2024-25)",
    "course_code": "MAT303F",
    "course_title": "Differential Geometry",
    "subject": "Mathematics",
    "year": "2024-25",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/APNuKsRE5cg?si=BF-4oPKyxO4crcy2",
        "yt_id": "APNuKsRE5cg"
      }
    ],
    "questions": [
      {
        "id": "MAT303F_2024-25_Q1",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q01.png",
        "question": "1. 2. The (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "With $x'^i = t^i$, $x''^i = t'^i = \\frac{1}{\\rho} p^i$, and the Serret–Frenet formula $p'^i = \\frac{1}{\\sigma} b^i - \\frac{1}{\\rho} t^i$ (where $\\rho = 1/k$ and $\\sigma = 1/\\tau$), differentiating $x''^i$ with respect to arc length $s$ yields $x'''^i = -\\frac{\\rho'}{\\rho^2} p^i + \\frac{1}{\\rho} p'^i = -\\frac{1}{\\rho^2} t^i + \\frac{1}{\\rho\\sigma} b^i - \\frac{\\rho' p^i}{\\rho^2}$."
      },
      {
        "id": "MAT303F_2024-25_Q2",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q02.png",
        "question": "1. 2. The (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In the right-handed orthonormal Serret–Frenet triad $(t, p, b)$ in rectangular Cartesian coordinates ($g_{ij} = \\delta_{ij}$), cyclic cross products satisfy $\\mathbf{t} = \\mathbf{p} \\times \\mathbf{b}$, $\\mathbf{p} = \\mathbf{b} \\times \\mathbf{t}$, and $\\mathbf{b} = \\mathbf{t} \\times \\mathbf{p}$, which in Levi-Civita index form are $t^i = \\epsilon_{ijk} p^j b^k$, $p^i = \\epsilon_{ijk} b^j t^k$, and $b^i = \\epsilon_{ijk} t^j p^k$. Hence all three (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2024-25_Q3",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q03.png",
        "question": "—x 2. 3. (D) — x'i",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Using the Serret–Frenet formulas from Q5, $t'^i = k p^i$, $t''^j = -k^2 t^j + k' p^j + k\\tau b^j$, and $t'''^k = (-3kk') t^k + (k'' - k^3 - k\\tau^2) p^k + (2k'\\tau + k\\tau') b^k$. Evaluating the scalar triple product $\\epsilon_{ijk} t'^i t''^j t'''^k = \\det[t', t'', t''']$ with $\\epsilon_{ijk} t^i p^j b^k = 1$ gives $-k\\big[(-k^2)(2k'\\tau + k\\tau') + 3k^2 k'\\tau\\big] = k^3(k\\tau' - k'\\tau)$, which also equals $k^5 \\frac{d}{ds}\\left(\\frac{\\tau}{k}\\right)$; thus both (A) and (B) are true."
      },
      {
        "id": "MAT303F_2024-25_Q4",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q04.png",
        "question": "1332 4. The value equal to : (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "With $x'^i = t^i$, $x''^j = k p^j$, and $x'''^k = -k^2 t^k + k' p^k + k\\tau b^k$ (consistent with Q2 and Q5), antisymmetry of $\\epsilon_{ijk}$ eliminates repeated vectors and leaves $\\epsilon_{ijk} x'^i x''^j x'''^k = k^2\\tau (\\epsilon_{ijk} t^i p^j b^k) = k^2\\tau$. Dividing by $k^2$ ($k \\neq 0$) yields $\\tau$."
      },
      {
        "id": "MAT303F_2024-25_Q5",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q05.png",
        "question": "4. The value equal to : (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "These three identities are the standard Serret–Frenet formulas for a unit-speed space curve with curvature $k$, torsion $\\tau$, unit tangent $t^i$, unit principal normal $p^i$, and unit binormal $b^i = (\\mathbf{t} \\times \\mathbf{p})^i$: $t'^i = k p^i$, $p'^i = \\tau b^i - k t^i$, and $b'^i = -\\tau p^i$. Hence all three (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2024-25_Q6",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q06.png",
        "question": "5. 'i = kpi 6. Where the symbols have their usual meaning.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "On a regular surface $x^i = x^i(u^1, u^2)$, the coordinate tangent vectors $X_1 = \\frac{\\partial \\mathbf{x}}{\\partial u^1}$ and $X_2 = \\frac{\\partial \\mathbf{x}}{\\partial u^2}$ span the tangent plane, so their cross product $X_1 \\times X_2$ is orthogonal to the surface. Normalizing by $|X_1 \\times X_2|$ yields the unit surface normal vector $\\frac{X_1 \\times X_2}{|X_1 \\times X_2|}$."
      },
      {
        "id": "MAT303F_2024-25_Q7",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q07.png",
        "question": "7. 8. Let Aadua = 0 be the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A direction $\\delta u^\\alpha$ along the family $A_\\mu \\delta u^\\mu = 0$ satisfies $\\delta u^\\alpha \\propto \\epsilon^{\\alpha\\mu} A_\\mu$ (using the contravariant 2D surface $\\epsilon$-tensor). Requiring orthogonality $g_{\\alpha\\beta} \\delta u^\\alpha du^\\beta = 0$ to the trajectory tangent $du^\\beta$ gives $\\epsilon^{\\alpha\\mu} g_{\\alpha\\beta} A_\\mu du^\\beta = 0$ (printed with dummy index $u$ for $\\mu$), which is only properly contracted with upper indices on $\\epsilon^{\\alpha u}$ as in (C)."
      },
      {
        "id": "MAT303F_2024-25_Q8",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q08.png",
        "question": "7. 8. 8. be the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the local existence and uniqueness theorem for geodesics on a smooth surface, through any two sufficiently close points in a normal neighborhood there passes a unique (1) geodesic. Using standard B.Sc. textbook shorthand (omitting the local neighborhood qualifier), (A) 1 is the intended answer."
      },
      {
        "id": "MAT303F_2024-25_Q9",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q09.png",
        "question": "8. 9. (D) eau gaßAu - duß = O Z Through any two point on the surface how many geodesics can",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A space curve $r(t) = (a\\cos t, b\\sin t, f(t))$ (with $a,b \\neq 0$) is planar iff $[r', r'', r'''] = 0$, i.e. $\\det\\begin{pmatrix}-a\\sin t & b\\cos t & f'(t)\\\\ -a\\cos t & -b\\sin t & f''(t)\\\\ a\\sin t & -b\\cos t & f'''(t)\\end{pmatrix} = ab\\big(f'''(t) + f'(t)\\big) = 0$. Solving $f'''(t) + f'(t) = 0$ (or equivalently substituting into a general plane $\\alpha x + \\beta y + \\gamma z + \\delta = 0$) yields $f(t) = C_1 + C_2 \\cos t + C_3 \\sin t$."
      },
      {
        "id": "MAT303F_2024-25_Q10",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q10.png",
        "question": "the following is 10. g12 —g 11.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a surface with tangent vectors $X_1, X_2$, the covariant metric matrix is $(g_{\\alpha\\beta}) = \\begin{pmatrix} X_1 \\cdot X_1 & X_1 \\cdot X_2 \\\\ X_1 \\cdot X_2 & X_2 \\cdot X_2 \\end{pmatrix}$ with determinant $g = \\det(g_{\\alpha\\beta}) \\neq 0$. Inverting $(g_{\\alpha\\beta})$ gives the contravariant metric components $g^{11} = \\frac{X_2 \\cdot X_2}{g}$, $g^{22} = \\frac{X_1 \\cdot X_1}{g}$, and $g^{12} = g^{21} = -\\frac{X_1 \\cdot X_2}{g}$, so all (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2024-25_Q11",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q11.png",
        "question": "IO. g 12 — 11. Which of the correct?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a space curve $x^i = x^i(s)$ parametrized by arc length $s$, the radius of curvature is $\\rho = \\frac{1}{k}$ (where $k$ denotes curvature $\\kappa$), the radius of torsion is $\\sigma = \\frac{1}{\\tau}$, and the unit tangent vector has components $t^i = \\frac{dx^i}{ds} = x'^i$. Since (A), (B), and (C) are all valid standard identities, (D) is correct."
      },
      {
        "id": "MAT303F_2024-25_Q12",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q12.png",
        "question": "(C) g12 - (D) All (A), (B) and (C) Which of the following is correct? 11.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The point $(3,5,7)$ corresponds to $t = 1$, where $\\mathbf{r}'(1) = (2, 6, 12)$ and $\\mathbf{r}''(1) = (0, 6, 24)$. The osculating plane (having three-point contact) is given by $\\det[\\mathbf{X} - (3,5,7),\\, \\mathbf{r}'(1),\\, \\mathbf{r}''(1)] = 0$, i.e., $72(x-3) - 48(y-5) + 12(z-7) = 0$, which simplifies to $6x - 4y + z - 5 = 0$. (Substituting $(x(t), y(t), z(t))$ gives $4(t-1)^3 = 0$, confirming three-point contact at $t=1$.)"
      },
      {
        "id": "MAT303F_2024-25_Q13",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q13.png",
        "question": "13. The differential geodesic on a xi(ua) is : equation of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The differential equation of a geodesic on a surface $x^i = x^i(u^\\alpha)$ parametrized by arc length $s$ is $\\frac{d^2 u^\\alpha}{ds^2} + \\begin{Bmatrix} \\alpha \\\\ \\beta \\nu \\end{Bmatrix} \\frac{du^\\beta}{ds}\\frac{du^\\nu}{ds} = 0$, where the dummy index $\\nu$ is misprinted as $u$ across all four options. Only (A) has both the correct second-order derivative $\\frac{d^2 u^\\alpha}{ds^2}$ and the positive Christoffel symbol term."
      },
      {
        "id": "MAT303F_2024-25_Q14",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q14.png",
        "question": "13. 14. The differential equation of geodesic on a surface x — xi(ua) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a surface with metric determinant $g > 0$, the contravariant and covariant permutation tensors are $e^{\\alpha\\beta} = \\frac{\\epsilon^{\\alpha\\beta}}{\\sqrt{g}}$ and $e_{\\alpha\\nu} = \\sqrt{g}\\,\\epsilon_{\\alpha\\nu}$, so (A) is true and (C) is false. Contracting on the first index yields $e^{\\alpha\\beta} e_{\\alpha\\nu} = \\epsilon^{\\alpha\\beta} \\epsilon_{\\alpha\\nu} = \\delta_\\nu^\\beta$ (with $\\nu$ printed as $u$), so (B) is also true; hence (D) Both (A) and (B) is correct."
      },
      {
        "id": "MAT303F_2024-25_Q15",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q15.png",
        "question": "duß duu following is 14. 15. (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In Euclidean 3-space with rectangular Cartesian coordinates $x^i$ (so $g_{ij}=\\delta_{ij}$ and $N_i = N^i$), the second fundamental tensor of the surface $x^i = x^i(u^\\alpha)$ is $d_{\\alpha\\beta} = N_i x^i_{,\\alpha\\beta} = N^i x^i_{,\\alpha\\beta}$ (where comma denotes partial or surface-covariant differentiation, which yield the same result since $N_i x^i_{,\\gamma} = 0$). Option (B) gives this formula with the differentiation indices $,\\alpha\\beta$ typeset on the baseline."
      },
      {
        "id": "MAT303F_2024-25_Q16",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q16.png",
        "question": "16. The equation of normal to the surface z = x2 + Y2 at the point (1, -1,2) is : 16.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Writing the surface as $F(x,y,z) = x^2 + y^2 - z = 0$, the gradient at $(1,-1,2)$ is $\\nabla F(1,-1,2) = (2x, 2y, -1)|_{(1,-1,2)} = (2, -2, -1) = -(-2, 2, 1)$. Hence the equation of the normal line through $(1,-1,2)$ is $\\frac{x-1}{-2} = \\frac{y+1}{2} = \\frac{z-2}{1}$, which is (A)."
      },
      {
        "id": "MAT303F_2024-25_Q17",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q17.png",
        "question": "16. The equation of normal to the surface z = x2 + at the point (1, -1,2) is : z—2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Each component of $\\mathbf{r}(t) = 3t^4\\hat{i} + 6t^9\\hat{j} + \\hat{k}$ is a polynomial in $t$, so derivatives of all orders exist and are continuous on $-\\infty < t < \\infty$. Thus the curve is infinitely differentiable, i.e., of maximal smoothness class $C^\\infty$ on $(-\\infty, \\infty)$."
      },
      {
        "id": "MAT303F_2024-25_Q18",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q18.png",
        "question": "-2 (D) -2 2 2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Each triple $(2,1,3)$, $(3,2,1)$, and $(1,3,2)$ is obtained from $(1,2,3)$ by a single transposition and is therefore an odd permutation. By definition of the Levi-Civita symbol, $\\epsilon_{ijk} = -1$ for all three triples."
      },
      {
        "id": "MAT303F_2024-25_Q19",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q19.png",
        "question": "19. g12 = O g 12 = g12 = 2 g12 = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "At a regular point on a surface with $g_{11} > 0$ and $g_{22} > 0$, the angle $\\theta$ between the two parametric (coordinate) curves satisfies $\\cos\\theta = \\frac{g_{12}}{\\sqrt{g_{11}g_{22}}}$. Thus the parametric curves are orthogonal ($\\cos\\theta = 0$) if and only if $g_{12} = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q20",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q20.png",
        "question": "19. g12 = O g 12 = g12 = 2 g12 = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Any regular surface admits infinitely many distinct parametrizations obtained via smooth invertible parameter transformations with non-vanishing Jacobian. Therefore, the parametric equation of a surface is not unique."
      },
      {
        "id": "MAT303F_2024-25_Q21",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q21.png",
        "question": "20. 21. (D) g12 = —1 The parametric equation of the surface is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For $\\mathbf{x}(u^1, u^2) = (u^1 \\cos u^2, u^1 \\sin u^2, a u^2)$, the second partial derivative with respect to $u^1$ is $\\frac{\\partial^2 \\mathbf{x}}{\\partial (u^1)^2} = (0, 0, 0)$. Since $N_i \\frac{\\partial x^i}{\\partial u^\\gamma} = 0$, the Christoffel term vanishes in $d_{11} = N_i x^i_{,11} = \\mathbf{N} \\cdot \\frac{\\partial^2 \\mathbf{x}}{\\partial (u^1)^2} = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q22",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q22.png",
        "question": "22. 23. The necessary and sufficient condition that a surface be plane is that :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A connected regular surface lies in a plane if and only if its unit normal $\\mathbf{N}$ is constant everywhere. By the Weingarten equations $\\mathbf{N}_{,\\alpha} = -g^{\\beta\\gamma} d_{\\alpha\\beta} \\mathbf{x}_{,\\gamma}$ and $d_{\\alpha\\beta} = \\mathbf{N} \\cdot \\mathbf{x}_{,\\alpha\\beta}$, this holds if and only if $d_{\\alpha\\beta} = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q23",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q23.png",
        "question": "22. 23. The necessary and sufficient condition that a surface be plane is that :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Covariant differentiation of $g_{\\alpha\\gamma} = \\delta_{ij} x^i_{,\\alpha} x^j_{,\\gamma}$ with respect to $u^\\beta$ together with Ricci's lemma ($g_{\\alpha\\gamma,\\beta} = 0$) and symmetry $x^i_{,\\alpha\\beta} = x^i_{,\\beta\\alpha}$ implies $x^i_{,\\alpha\\beta}$ is orthogonal to every tangent vector $x^i_{,\\gamma}$. Thus $x^i_{,\\alpha\\beta}$ is parallel to the unit normal $N^i$, giving Gauss's surface equation $x^i_{,\\alpha\\beta} = d_{\\alpha\\beta} N^i$."
      },
      {
        "id": "MAT303F_2024-25_Q24",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q24.png",
        "question": "(D) daß xi = xi(u\") t: 23. xiaß = d2 Ni xiaß = daßNi",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Gaussian curvature $k$ is the determinant of the shape operator $g^{\\alpha\\gamma} d_{\\gamma\\beta}$. Using symmetry of $d_{\\alpha\\beta}$ and $g_{\\alpha\\beta}$, this gives $k = \\frac{\\det(d_{\\alpha\\beta})}{\\det(g_{\\alpha\\beta})} = \\frac{d_{11} d_{22} - d_{12}^2}{g_{11} g_{22} - g_{12}^2}$."
      },
      {
        "id": "MAT303F_2024-25_Q25",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q25.png",
        "question": "25. For the surface x1 = u,x2 = v, x3 = u2 — v2, the value of g12 is 25. 26.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "With $\\mathbf{x}_1 = (1, 0, 2u)$ and $\\mathbf{x}_2 = (0, 1, -2v)$, we get $g_{11} = 1 + 4u^2$, $g_{12} = -4uv$, and $g_{22} = 1 + 4v^2$, so $g = g_{11} g_{22} - g_{12}^2 = 1 + 4u^2 + 4v^2$. Therefore the contravariant component is $g^{12} = \\frac{-g_{12}}{g} = \\frac{4uv}{1 + 4u^2 + 4v^2}$."
      },
      {
        "id": "MAT303F_2024-25_Q26",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q26.png",
        "question": "25. 912: For the surface xl = u,x2 = v, 25. 26.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Setting $u^1 = x$, $u^2 = y$, and $z = \\ln\\cos x - \\ln\\cos y$, we obtain $p = -\\tan x$, $q = \\tan y$, $r = -\\sec^2 x$, $s = 0$, and $t = \\sec^2 y$. With $g = 1 + p^2 + q^2$, we have $g_{11} = \\sec^2 x$, $g_{22} = \\sec^2 y$, $d_{11} = -\\frac{\\sec^2 x}{\\sqrt{g}}$, $d_{12} = 0$, and $d_{22} = \\frac{\\sec^2 y}{\\sqrt{g}}$, whence $g^{\\alpha\\beta} d_{\\alpha\\beta} = \\frac{g_{22} d_{11} + g_{11} d_{22}}{g} = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q27",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q27.png",
        "question": "—4uv (D) I—U2+V2 For .the surface z = loge the value of gaßdaß is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The mean curvature $M$ is half the trace of the shape operator $g^{\\alpha\\gamma} d_{\\gamma\\beta}$ (the arithmetic mean of the principal curvatures), which equals $\\frac{g^{\\alpha\\beta} d_{\\alpha\\beta}}{2}$."
      },
      {
        "id": "MAT303F_2024-25_Q28",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q28.png",
        "question": "xi = xi(s) xi 28. Eijk (Xi — xi) 29 The equation of osculating plane",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The osculating plane at $x^i(s)$ passes through $x^i$ and is spanned by the tangent $x'^i$ and principal normal direction $x''^i$ (for nonzero curvature). A point $X^i$ lies in this plane if and only if the scalar triple product of $X^i - x^i$, $x'^i$, and $x''^i$ vanishes, i.e., $\\epsilon_{ijk} (X^i - x^i) x'^j x''^k = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q29",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q29.png",
        "question": "28. 29. The equation of osculating plane at the point xi of the curve xi = xi(s) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Let $\\mathbf{a}$ be a fixed unit vector along the line, so $\\mathbf{t} \\cdot \\mathbf{a} = \\cos\\theta$ and $\\mathbf{b} \\cdot \\mathbf{a} = \\cos\\phi$. Differentiating with respect to arc length $s$ via the Serret–Frenet formulas $\\mathbf{t}' = k\\mathbf{n}$ and $\\mathbf{b}' = -\\tau\\mathbf{n}$ yields $k(\\mathbf{n} \\cdot \\mathbf{a}) = -\\sin\\theta \\frac{d\\theta}{ds}$ and $-\\tau(\\mathbf{n} \\cdot \\mathbf{a}) = -\\sin\\phi \\frac{d\\phi}{ds}$, giving $\\frac{\\sin\\theta}{\\sin\\phi}\\frac{d\\theta}{d\\phi} = -\\frac{k}{\\tau}$ and hence $\\frac{\\sin\\theta}{\\sin\\phi}\\frac{d\\theta}{d\\phi} + \\frac{k}{\\tau} = 0$."
      },
      {
        "id": "MAT303F_2024-25_Q30",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q30.png",
        "question": "sin sin 0 curve then — + — is equal",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "By the Serret–Frenet formulas ($\\kappa = 1/\\rho$, $\\tau = 1/\\sigma$), $\\mathbf{x}''' = -\\frac{1}{\\rho^2}\\mathbf{t} - \\frac{\\rho'}{\\rho^2}\\mathbf{n} + \\frac{1}{\\rho\\sigma}\\mathbf{b}$, so $x'''^i x'''^i = \\frac{1}{\\rho^2\\sigma^2} + \\frac{1 + \\rho'^2}{\\rho^4}$, whereas $x''''^i x''''^i = \\frac{9\\rho'^2}{\\rho^6} + \\left(\\frac{2\\rho'^2 - \\rho\\rho'' - 1}{\\rho^3} - \\frac{1}{\\rho\\sigma^2}\\right)^2 + \\left(\\frac{2\\rho'\\sigma + \\rho\\sigma'}{\\rho^2\\sigma^2}\\right)^2$. Both the stem ($x''''^i$ instead of $x'''^i$, differing in derivative order and value) and options (B)–(C) ($\\rho^{12}$ instead of $\\rho'^2$) contain fatal mathematical misprints in both English and Hindi, leaving no mathematically correct option among (A)–(D)."
      },
      {
        "id": "MAT303F_2024-25_Q31",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q31.png",
        "question": "31. 32. The value of is equal to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using the Serret-Frenet formulae $t'^i = k p^i$, $p'^i = \\tau b^i - k t^i$, and $b'^i = -\\tau p^i$ with right-handed orthonormal triad $\\epsilon_{ijk} t^i p^j b^k = 1$, we have $b'^i = -\\tau p^i$, $b''^j = k\\tau t^j - \\tau' p^j - \\tau^2 b^j$, and $b'''^k = (k'\\tau + 2k\\tau')t^k + (k^2\\tau - \\tau'' + \\tau^3)p^k - 3\\tau\\tau' b^k$. Expanding $\\epsilon_{ijk} b'^i b''^j b'''^k$ using $\\epsilon_{ijk} p^i t^j b^k = -1$ and $\\epsilon_{ijk} p^i b^j t^k = 1$ gives $(-\\tau)\\bigl[(k\\tau)(-3\\tau\\tau')(-1) + (-\\tau^2)(k'\\tau + 2k\\tau')(1)\\bigr] = \\tau^3(k'\\tau - k\\tau') = \\tau^5 \\frac{d}{ds}\\left(\\frac{k}{\\tau}\\right)$ (and the same result holds under the opposite torsion sign convention $b'^i = \\tau p^i$, $p'^i = -\\tau b^i - k t^i$)."
      },
      {
        "id": "MAT303F_2024-25_Q32",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q32.png",
        "question": "31. 32. The value of is equal to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a curve $x^i = x^i(s)$ parameterized by arc length $s$, $\\frac{d^2 x^i}{ds^2} = \\frac{dt^i}{ds} = k p^i$. Thus $k = 0$ identically if and only if $\\frac{d^2 x^i}{ds^2} = 0$ everywhere, which integrates to $x^i(s) = a^i s + c^i$ with unit vector $a^i$, i.e., a straight line."
      },
      {
        "id": "MAT303F_2024-25_Q33",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q33.png",
        "question": "32. 33. Where the symbols have their usual meaning. A necessary and sufficient",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $\\mathbf{r}(u^1, u^2) = (a\\cos u^1 \\cos u^2,\\, a\\sin u^1 \\cos u^2,\\, a\\sin u^2)$, we get $\\mathbf{r}_1 = (-a\\sin u^1 \\cos u^2,\\, a\\cos u^1 \\cos u^2,\\, 0)$ and $\\mathbf{r}_2 = (-a\\cos u^1 \\sin u^2,\\, -a\\sin u^1 \\sin u^2,\\, a\\cos u^2)$. Hence $g_{11} = \\|\\mathbf{r}_1\\|^2 = a^2\\cos^2 u^2$, $g_{12} = \\mathbf{r}_1 \\cdot \\mathbf{r}_2 = 0$, and $g_{22} = \\|\\mathbf{r}_2\\|^2 = a^2$, giving $ds^2 = a^2\\cos^2 u^2 (du^1)^2 + a^2(du^2)^2$."
      },
      {
        "id": "MAT303F_2024-25_Q34",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q34.png",
        "question": "34. 35. The first fundamental form of surface xi = xi(ua) is : (A) ds2 = gaßduaduß",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a surface $x^i = x^i(u^\\alpha)$ in Euclidean 3-space, $dx^i = \\frac{\\partial x^i}{\\partial u^\\alpha} du^\\alpha$, so the squared arc-length element is $ds^2 = \\delta_{ij} dx^i dx^j = \\left(\\delta_{ij} \\frac{\\partial x^i}{\\partial u^\\alpha} \\frac{\\partial x^j}{\\partial u^\\beta}\\right) du^\\alpha du^\\beta = g_{\\alpha\\beta} du^\\alpha du^\\beta$."
      },
      {
        "id": "MAT303F_2024-25_Q35",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q35.png",
        "question": "34. 35. The first fundamental form of surface xi = xi(ua) is : (A) ds2 = gaßduaduß",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Computing $\\frac{\\partial x^i}{\\partial u^2}$ gives $(-a\\cos u^1 \\sin u^2,\\, -a\\sin u^1 \\sin u^2,\\, a\\cos u^2)$, so $g_{22} = \\sum_{i=1}^3 \\left(\\frac{\\partial x^i}{\\partial u^2}\\right)^2 = a^2 \\sin^2 u^2(\\cos^2 u^1 + \\sin^2 u^1) + a^2\\cos^2 u^2 = a^2$."
      },
      {
        "id": "MAT303F_2024-25_Q36",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q36.png",
        "question": "Where a,ß = 1,2 and 35. 36. For the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the first Serret-Frenet formula in Cartesian coordinates, $x''^i = \\frac{d^2 x^i}{ds^2} = k p^i$, where $p^i$ is the unit principal normal ($p^i p_i = 1$) and $k \\ge 0$. Hence $k^2 = \\sum_{i=1}^3 (x''^i)^2$, so $k = \\sqrt{x''^i x''^i}$ in the textbook's Cartesian index shorthand (strictly $\\sqrt{x''^i x''_i}$ or $\\sqrt{\\delta_{ij} x''^i x''^j}$)."
      },
      {
        "id": "MAT303F_2024-25_Q37",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q37.png",
        "question": "MAT 303 37. (B) 1332 The value of the differential",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $\\frac{dx^i}{ds} = t^i$ and $\\frac{d^2 x^i}{ds^2} = k p^i = \\frac{1}{\\rho} p^i$, we have $\\rho \\frac{d^2 x^i}{ds^2} = p^i$. Using the Serret-Frenet equations $p'^i = \\frac{1}{\\sigma} b^i - \\frac{1}{\\rho} t^i$ and $b'^i = -\\frac{1}{\\sigma} p^i$, $\\sigma \\frac{d}{ds}\\left(\\rho \\frac{d^2 x^i}{ds^2}\\right) = b^i - \\frac{\\sigma}{\\rho} \\frac{dx^i}{ds}$; differentiating and adding $\\frac{d}{ds}\\left[\\frac{\\sigma}{\\rho} \\frac{dx^i}{ds}\\right]$ leaves $b'^i = -\\frac{1}{\\sigma} p^i = -\\frac{\\rho}{\\sigma} \\frac{d^2 x^i}{ds^2}$ (the same result holds if $p'^i = -\\frac{1}{\\sigma}b^i - \\frac{1}{\\rho}t^i$, $b'^i = +\\frac{1}{\\sigma}p^i$)."
      },
      {
        "id": "MAT303F_2024-25_Q38",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q38.png",
        "question": "37. 38. The value of the differential d2x' d",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $\\mathbf{r}(t) = (a\\cos t,\\, a\\sin t,\\, a t\\cot\\alpha)$ (with $a > 0$), $\\dot{\\mathbf{r}} = (-a\\sin t,\\, a\\cos t,\\, a\\cot\\alpha)$ has $\\|\\dot{\\mathbf{r}}\\| = a|\\csc\\alpha|$, and $\\ddot{\\mathbf{r}} = (-a\\cos t,\\, -a\\sin t,\\, 0)$ gives $\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}} = a^2(\\sin t\\cot\\alpha,\\, -\\cos t\\cot\\alpha,\\, 1)$ with $\\|\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}}\\| = a^2|\\csc\\alpha|$. Therefore $k = \\frac{\\|\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}}\\|}{\\|\\dot{\\mathbf{r}}\\|^3} = \\frac{a^2|\\csc\\alpha|}{a^3|\\csc\\alpha|^3} = \\frac{1}{a}\\sin^2\\alpha$."
      },
      {
        "id": "MAT303F_2024-25_Q39",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q39.png",
        "question": "c d2xi p ds2 38. 39. a d2xi",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For $\\mathbf{r}(t) = (a\\cos t,\\, a\\sin t,\\, a t\\tan\\alpha)$, we have $\\dot{\\mathbf{r}} = (-a\\sin t,\\, a\\cos t,\\, a\\tan\\alpha)$, $\\ddot{\\mathbf{r}} = (-a\\cos t,\\, -a\\sin t,\\, 0)$, and $\\dddot{\\mathbf{r}} = (a\\sin t,\\, -a\\cos t,\\, 0)$. Thus $\\|\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}}\\|^2 = a^4(1 + \\tan^2\\alpha) = a^4\\sec^2\\alpha$ and $[\\dot{\\mathbf{r}}, \\ddot{\\mathbf{r}}, \\dddot{\\mathbf{r}}] = a^3\\tan\\alpha$, yielding $\\tau = \\frac{[\\dot{\\mathbf{r}}, \\ddot{\\mathbf{r}}, \\dddot{\\mathbf{r}}]}{\\|\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}}\\|^2} = \\frac{a^3\\tan\\alpha}{a^4\\sec^2\\alpha} = \\frac{1}{a}\\sin\\alpha\\cos\\alpha$."
      },
      {
        "id": "MAT303F_2024-25_Q40",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q40.png",
        "question": "40. The equation o! evolute Cl of given curve C is : 40. fig C Cl",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "An evolute $C_1$ has points $x_1^i = x^i + \\lambda p^i + \\mu b^i$ in the normal plane of $C$ whose tangent $\\frac{dx_1^i}{ds} = (1 - \\lambda k)t^i + (\\lambda' - \\mu\\tau)p^i + (\\mu' + \\lambda\\tau)b^i$ (under $p'^i = \\tau b^i - k t^i$, $b'^i = -\\tau p^i$) is parallel to $\\lambda p^i + \\mu b^i$. Setting the $t^i$-component to zero gives $\\lambda = \\frac{1}{k} = \\rho$, and proportionality of the $p^i, b^i$ components gives $\\frac{\\rho\\mu' - \\mu\\rho'}{\\rho^2 + \\mu^2} = -\\tau$, i.e., $\\frac{d}{ds}\\operatorname{arccot}\\left(\\frac{\\mu}{\\rho}\\right) = \\tau$, so $\\mu = \\rho\\cot\\left[\\int \\tau\\,ds + c\\right]$ and $x_1^i = x^i + \\rho p^i + \\rho\\cot\\left[\\int \\tau\\,ds + c\\right] b^i$."
      },
      {
        "id": "MAT303F_2024-25_Q41",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q41.png",
        "question": "(D) x{ = xl + p cot T ds + c]bi 41. (A) Xli = xi + (cs)ti 42.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "An involute $C_1$ of $C: x^i = x^i(s)$ lies on the tangent surface $x_1^i = x^i + \\lambda(s) t^i$ and has its tangent orthogonal to $t^i$. Differentiating gives $\\frac{dx_1^i}{ds} = (1 + \\lambda'(s))t^i + \\lambda(s)\\kappa p^i$, so $t_i \\frac{dx_1^i}{ds} = 1 + \\lambda'(s) = 0 \\implies \\lambda(s) = c - s$, yielding $x_1^i = x^i + (c-s)t^i$."
      },
      {
        "id": "MAT303F_2024-25_Q42",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q42.png",
        "question": "(D) x{ = xl + p cot T ds + c]bi 41. (A) Xli = xi + (cs)ti 42.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For $x^1 = a\\cos t$, $x^2 = a\\sin t$, $x^3 = bt$, the speed is $\\frac{ds}{dt} = \\sqrt{(-a\\sin t)^2 + (a\\cos t)^2 + b^2} = \\sqrt{a^2+b^2}$. Integrating from $t = 0$ to $t = \\pi/2$ gives the arc length $L = \\int_0^{\\pi/2}\\sqrt{a^2+b^2}\\,dt = \\frac{\\pi}{2}\\sqrt{a^2+b^2}$."
      },
      {
        "id": "MAT303F_2024-25_Q43",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q43.png",
        "question": "43. The equation of osculating plane at the point t = 1 of a curve r = (3at, 3bt2,ct3) is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "At $t = 1$, $\\mathbf{r} = (3a, 3b, c)$, $\\mathbf{r}' = (3a, 6b, 3c)$, and $\\mathbf{r}'' = (0, 6b, 6c)$. Setting the osculating plane determinant $\\det[\\mathbf{x} - \\mathbf{r}(1),\\, \\mathbf{r}'(1),\\, \\mathbf{r}''(1)] = 0$ yields $18[bc(x - 3a) - ac(y - 3b) + ab(z - c)] = 0 \\implies bcx - acy + abz = abc$, i.e., $\\frac{x}{a} - \\frac{y}{b} + \\frac{z}{c} = 1$."
      },
      {
        "id": "MAT303F_2024-25_Q44",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q44.png",
        "question": "43. 44. The equation of osculating plane at the point t = 1 of a curve r = (3at, 3bt2, ct3) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "With $a > 0$ and $\\tan t > 0$, $\\dot{s} = a(\\sec^2 t + \\csc^2 t) = \\frac{4a}{\\sin^2 2t}$ and $\\mathbf{t} = (\\sin^2 t, -\\cos^2 t, \\frac{\\sin 2t}{\\sqrt{2}})$, giving $|\\frac{d\\mathbf{t}}{dt}| = \\sqrt{2}$, so $\\kappa = \\frac{\\sin^2 2t}{2\\sqrt{2}\\,a}$ and $\\rho = \\frac{2\\sqrt{2}\\,a}{\\sin^2 2t}$ (A). Similarly, $|\\tau| = \\frac{\\sin^2 2t}{2\\sqrt{2}\\,a}$, giving unsigned radius of torsion $\\sigma = \\frac{2\\sqrt{2}\\,a}{\\sin^2 2t}$ (B, or signed under $\\mathbf{b}' = +\\tau\\mathbf{n}$) and $\\tau^2 + \\kappa^2 = 2\\left(\\frac{4\\sin^2 t\\cos^2 t}{2\\sqrt{2}\\,a}\\right)^2 = \\frac{4\\sin^4 t\\cos^4 t}{a^2}$ (C)."
      },
      {
        "id": "MAT303F_2024-25_Q45",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q45.png",
        "question": "(D) For 44. x = a tan t, 45.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Tangent vectors along $u^2 = c^2$ and $u^1 = c^1$ are proportional to $\\mathbf{x}_{,1}$ and $\\mathbf{x}_{,2}$, which have lengths $\\sqrt{g_{11}}$ and $\\sqrt{g_{22}}$ and inner product $g_{12}$, so the exact formula is $\\cos\\theta = \\frac{g_{12}}{\\sqrt{g_{11}g_{22}}}$. However, in both English and Hindi, option (A) prints $\\frac{g_{12}}{\\sqrt{g_{12}g_{22}}}$ (which is undefined at $\\theta = \\pi/2$ and non-real for $\\theta > \\pi/2$), and (B)-(D) are also mathematically false."
      },
      {
        "id": "MAT303F_2024-25_Q46",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q46.png",
        "question": "46. If the space curve C: xi = xi(s) has constant torsion T, then the curve Cl given by x1 = —+ f bids has :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Differentiating $x_1^i = -\\frac{p^i}{\\tau} + \\int b^i\\,ds$ for constant $\\tau \\neq 0$ via $\\frac{dp^i}{ds} = \\tau b^i - \\kappa t^i$ gives $\\frac{dx_1^i}{ds} = \\frac{\\kappa}{\\tau}t^i$, so $\\frac{ds_1}{ds} = \\frac{\\kappa}{|\\tau|}$ and $t_1^i = \\operatorname{sgn}(\\tau)t^i$. Differentiating wrt $s_1$ yields $\\kappa_1 p_1^i = \\frac{dt_1^i}{ds_1} = \\frac{\\operatorname{sgn}(\\tau)\\kappa p^i}{\\kappa/|\\tau|} = \\tau p^i$, hence $C_1$ has constant curvature $\\kappa_1 = |\\tau| = \\pm\\tau$."
      },
      {
        "id": "MAT303F_2024-25_Q47",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q47.png",
        "question": "c:xi = xi(s) 46. 47. If the space curve C:xi = xi(s) has constant torsion T, then the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Expanding $N^i_{,\\alpha} = c^\\beta_\\alpha x^i_{,\\beta}$ and differentiating $N_i x^i_{,\\gamma} = 0$ covariantly gives $N_{i,\\alpha}x^i_{,\\gamma} = -N_i x^i_{,\\gamma\\alpha} = -d_{\\alpha\\gamma}$ by Gauss's formula $x^i_{,\\alpha\\gamma} = d_{\\alpha\\gamma}N^i$. Contracting with $g^{\\gamma\\mu}$ yields $c^\\mu_\\alpha = -d_{\\alpha\\gamma}g^{\\gamma\\mu}$, so $N^i_{,\\alpha} = -d_{\\alpha\\mu}g^{\\mu\\beta}x^i_{,\\beta}$ (printed with dummy index $u$ in place of $\\mu$)."
      },
      {
        "id": "MAT303F_2024-25_Q48",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q48.png",
        "question": "(C) Constant curvature '—T ' (D) Constant curvature '—T The Weingarten equation of the 47. surface xi = xi(uC) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The 2D surface covariant permutation tensor is defined as $e_{\\alpha\\beta} = \\sqrt{g}\\,\\epsilon_{\\alpha\\beta}$, where $g = \\det(g_{\\alpha\\beta}) > 0$ and $\\epsilon_{\\alpha\\beta}$ is the Levi-Civita symbol. Hence $e_{11} = e_{22} = 0$ (A) and $e_{12} = \\sqrt{g}$, $e_{21} = -\\sqrt{g}$ (B), so both (A) and (B) hold."
      },
      {
        "id": "MAT303F_2024-25_Q49",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q49.png",
        "question": "12 — (C) ell = (D) Both (A) and (B) Where the symbols have usual meaning.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since $t^i = \\frac{\\dot{x}^i}{\\dot{s}}$, differentiating wrt $s$ gives $p^i = \\rho\\frac{dt^i}{ds} = \\frac{\\rho}{\\dot{s}}\\frac{d}{dt}\\left(\\frac{\\dot{x}^i}{\\dot{s}}\\right) = \\frac{\\rho}{\\dot{s}^3}(\\ddot{x}^i\\dot{s} - \\dot{x}^i\\ddot{s})$, confirming (A). Taking the binormal $\\mathbf{b} = \\mathbf{t} \\times \\mathbf{p} = \\frac{\\rho}{\\dot{s}^3}(\\dot{\\mathbf{x}} \\times \\ddot{\\mathbf{x}})$ in rectangular Cartesian coordinates with $(i,j,k)$ a cyclic permutation of $(1,2,3)$ gives $b^i = \\frac{\\rho}{\\dot{s}^3}(\\dot{x}^j\\ddot{x}^k - \\dot{x}^k\\ddot{x}^j)$, confirming (B)."
      },
      {
        "id": "MAT303F_2024-25_Q50",
        "year": "2024-25",
        "course_code": "MAT303F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2024-25/Q50.png",
        "question": "49. 50. Which of the following correct? (A) pi — — *is:)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A one-parameter family of curves on a surface $x^i = x^i(u^\\alpha)$ ($\\alpha = 1, 2$) is defined by a first-order Pfaffian differential equation $A_1\\,du^1 + A_2\\,du^2 = 0$, i.e., $A_\\alpha du^\\alpha = 0$. Options (B)-(D) equate a scalar 1-form to a rank-2 tensor $d_{\\alpha\\beta}$ (with unbalanced free indices), which is invalid."
      }
    ]
  },
  "MAT303F_2025-26": {
    "id": "MAT303F_2025-26",
    "name": "MAT303F: Differential Geometry (2025-26)",
    "course_code": "MAT303F",
    "course_title": "Differential Geometry",
    "subject": "Mathematics",
    "year": "2025-26",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/YAl3rCR_rAs?si=TaS-tMuImEhSlkcS",
        "yt_id": "YAl3rCR_rAs"
      }
    ],
    "questions": [
      {
        "id": "MAT303F_2025-26_Q1",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q01.png",
        "question": "The value of when i, J, k — 2.1,3 or 3,2.1 or 13.2 is equal to : 1. 2. 3,2.1 1,3.2 e",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The permutation (Levi-Civita) symbol $\\epsilon_{ijk}$ equals $+1$ for even (cyclic) permutations of $(1,2,3)$ and $-1$ for odd (anti-cyclic) permutations. Each of $(2,1,3)$, $(3,2,1)$, and $(1,3,2)$ differs from $(1,2,3)$ by a single transposition, so all three are odd permutations and $\\epsilon_{ijk} = -1$."
      },
      {
        "id": "MAT303F_2025-26_Q2",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q02.png",
        "question": "The value of when i, J, k — 2.1,3 or 3,2.1 or 13.2 is equal to : 1. 2. 3,2.1 1,3.2 e",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "An involute $c_1$ lies on the tangent line to $c$, so $x_1^i = x^i + \\lambda(s)t^i$. Differentiating with respect to arc length $s$ using $t'^i = k p^i$ gives $x_1'^i = (1+\\lambda')t^i + \\lambda k p^i$; orthogonality of the tangents ($t^i x_1'^i = 0$) requires $1 + \\lambda'(s) = 0$, hence $\\lambda(s) = c - s$ and $x_1^i = x^i + (c - s)t^i$."
      },
      {
        "id": "MAT303F_2025-26_Q3",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q03.png",
        "question": "The equation of involute ct of given curve c is : (A) (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "From the Serret-Frenet equation $\\frac{db^i}{ds} = -\\tau p^i$ (with $|p^i|=1$), taking norms yields $|\\tau| = \\left|\\frac{db^i}{ds}\\right|$, so $\\tau = \\pm\\left|\\frac{db^i}{ds}\\right|$ rather than strictly $+\\left|\\frac{db^i}{ds}\\right|$ or $-\\left|\\frac{db^i}{ds}\\right|$ (for instance, a left-handed helix has $\\tau < 0$). Option (C) is also invalid because it adds the vector component $\\frac{db^i}{ds}$ to $\\pm\\left|\\frac{db^i}{ds}\\right|$, so none of (A)–(C) is correct in general."
      },
      {
        "id": "MAT303F_2025-26_Q4",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q04.png",
        "question": "4. If O and are the angle made with a fixed line in space by the binomial tangent",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Let $a_i$ be a constant unit vector along the fixed line, so $\\cos\\theta = t^i a_i$ and $\\cos\\phi = b^i a_i$. Differentiating with respect to arc length $s$ gives $-\\sin\\theta\\frac{d\\theta}{ds} = k p^i a_i$ and $-\\sin\\phi\\frac{d\\phi}{ds} = -\\tau p^i a_i$; dividing the two equations yields $\\frac{-k}{\\tau} = \\frac{\\sin\\theta}{\\sin\\phi}\\frac{d\\theta}{d\\phi}$."
      },
      {
        "id": "MAT303F_2025-26_Q5",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q05.png",
        "question": "4. If O and are the angle made with a fixed line in space by the binomial tangent",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For $\\mathbf{r}(t) = (a\\cos t, a\\sin t, a t\\tan\\alpha)$, we have $\\dot{\\mathbf{r}} = (-a\\sin t, a\\cos t, a\\tan\\alpha)$, $\\ddot{\\mathbf{r}} = (-a\\cos t, -a\\sin t, 0)$, and $\\dddot{\\mathbf{r}} = (a\\sin t, -a\\cos t, 0)$. Hence $\\|\\dot{\\mathbf{r}} \\times \\ddot{\\mathbf{r}}\\|^2 = a^4\\sec^2\\alpha$ and $[\\dot{\\mathbf{r}}, \\ddot{\\mathbf{r}}, \\dddot{\\mathbf{r}}] = a^3\\tan\\alpha$, giving $\\tau = \\frac{a^3\\tan\\alpha}{a^4\\sec^2\\alpha} = \\frac{1}{a}\\sin\\alpha\\cos\\alpha$."
      },
      {
        "id": "MAT303F_2025-26_Q6",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q06.png",
        "question": "5. (B) (C) (D) The",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $\\mathbf{r}(t) = (c\\cosh t, c\\sinh t, c t)$ (with $c>0$), $\\dot{\\mathbf{r}} = c(\\sinh t, \\cosh t, 1)$ has norm $\\|\\dot{\\mathbf{r}}\\| = \\sqrt{2}c\\cosh t$, and $\\dot{\\mathbf{r}}\\times\\ddot{\\mathbf{r}} = c^2(-\\sinh t, \\cosh t, -1)$ has norm $\\sqrt{2}c^2\\cosh t$. Therefore the curvature is $k = \\frac{\\|\\dot{\\mathbf{r}}\\times\\ddot{\\mathbf{r}}\\|}{\\|\\dot{\\mathbf{r}}\\|^3} = \\frac{\\sqrt{2}c^2\\cosh t}{2\\sqrt{2}c^3\\cosh^3 t} = \\frac{1}{2c\\cosh^2 t}$."
      },
      {
        "id": "MAT303F_2025-26_Q7",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q07.png",
        "question": "The value off; (A) (B) (D) b'",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Using $\\dot{x}^i = \\dot{s}t^i$ and $\\ddot{x}^i = \\ddot{s}t^i + \\frac{\\dot{s}^2}{\\rho}p^i$ (where $\\rho = 1/k$ is the radius of curvature, misprinted as $P$), we obtain $\\frac{\\rho}{\\dot{s}^3}(\\dot{x}^j\\ddot{x}^k - \\dot{x}^k\\ddot{x}^j) = t^j p^k - t^k p^j$. Under the standard cyclic convention $(i,j,k)$ in $\\mathbb{E}^3$, $t^j p^k - t^k p^j = b^i$."
      },
      {
        "id": "MAT303F_2025-26_Q8",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q08.png",
        "question": "The value off; (A) (B) (D) b'",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Differentiating $t^i = \\frac{\\dot{x}^i}{\\dot{s}}$ with respect to $t$ gives $\\dot{s} t'^i = \\frac{\\ddot{x}^i\\dot{s} - \\dot{x}^i\\ddot{s}}{\\dot{s}^2}$. Substituting $t'^i = k p^i = \\frac{1}{\\rho}p^i$ (with radius of curvature $\\rho = 1/k$ printed as $P$) yields $\\frac{\\rho}{\\dot{s}^3}(\\ddot{x}^i\\dot{s} - \\dot{x}^i\\ddot{s}) = p^i$."
      },
      {
        "id": "MAT303F_2025-26_Q9",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q09.png",
        "question": "o. 9. Thc value offi (Eis — is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In the Serret-Frenet frame $(t^i, p^i, b^i)$ of a curve in $\\mathbb{E}^3$, $t'^i = k p^i$ and $b'^i = -\\tau p^i$ are the first and third Serret-Frenet formulae, while $t^i p^i = 0$ holds because the unit tangent and principal normal are orthogonal. Therefore all three statements (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q10",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q10.png",
        "question": "11. 12. The value of is : (A) kt2 (D) k2t2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Expanding $p'^i = \\alpha t^i + \\beta p^i + \\gamma b^i$ in the orthonormal Serret-Frenet basis: $p^i p^i = 1 \\implies \\beta = 0$, $t^i p^i = 0 \\implies \\alpha = -t'^i p^i = -k$, and $b^i p^i = 0 \\implies \\gamma = -b'^i p^i = \\tau$. Thus $p'^i = \\tau b^i - k t^i$."
      },
      {
        "id": "MAT303F_2025-26_Q11",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q11.png",
        "question": "11. 12. The value of is : (A) kt2 (D) k2t2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For an arc-length parameterized curve $x^i(s)$, $x'^i = t^i$, $x''^j = k p^j$, and $x'''^k = k' p^k + k(\\tau b^k - k t^k) = -k^2 t^k + k' p^k + k\\tau b^k$. By total antisymmetry of $\\epsilon_{ijk}$ and the right-handedness of the Frenet triad ($\\epsilon_{ijk} t^i p^j b^k = 1$), $\\epsilon_{ijk} x'^i x''^j x'''^k = k^2 \\tau \\epsilon_{ijk} t^i p^j b^k = k^2 \\tau$."
      },
      {
        "id": "MAT303F_2025-26_Q12",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q12.png",
        "question": "11. 12. The value of is : (A) kt2 (D) k2t2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "At $t=1$, $\\mathbf{r}(1) = (3a, 3b, c)$, $\\dot{\\mathbf{r}}(1) = 3(a, 2b, c)$, and $\\ddot{\\mathbf{r}}(1) = 6(0, b, c)$, so the osculating plane normal is proportional to $(a, 2b, c) \\times (0, b, c) = (bc, -ac, ab)$. Hence $bc(x - 3a) - ac(y - 3b) + ab(z - c) = 0$, which simplifies to $\\frac{x}{a} - \\frac{y}{b} + \\frac{z}{c} = 1$ (satisfying $3t - 3t^2 + t^3 - 1 = (t-1)^3$)."
      },
      {
        "id": "MAT303F_2025-26_Q13",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q13.png",
        "question": "11. 12. The value of is : (A) kt2 (D) k2t2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Lancret's theorem, a space curve is a (general) helix if and only if the ratio of its curvature to its torsion ($\\kappa/\\tau$) is constant. A circular helix requires both curvature and torsion to be individually constant, which is a strictly stronger condition."
      },
      {
        "id": "MAT303F_2025-26_Q14",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q14.png",
        "question": "13. 14. Jf the curvature and torsion of a curve is in constant ratio then the curve is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Writing a point on the evolute $c_1$ as $x_1^i = x^i + \\lambda p^i + \\mu b^i$, tangency of $x_1^i - x^i$ to $c_1$ requires $\\frac{dx_1^i}{ds} = (1 - k\\lambda) t^i + (\\lambda' - \\mu\\tau) p^i + (\\lambda\\tau + \\mu') b^i$ to be parallel to $\\lambda p^i + \\mu b^i$. This yields $\\lambda = 1/k = \\rho$ and $\\frac{\\mu\\lambda' - \\lambda\\mu'}{\\lambda^2 + \\mu^2} = \\tau$, integrating to $\\frac{d}{ds}\\arctan(\\rho/\\mu) = \\tau \\implies \\mu = \\rho \\cot\\left(\\int \\tau\\,ds + c\\right)$, giving $x_1^i = x^i + \\rho p^i + \\rho \\cot\\left(\\int \\tau\\,ds + c\\right) b^i$."
      },
      {
        "id": "MAT303F_2025-26_Q15",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q15.png",
        "question": "15. 16. 17. Which of the following is correct? (A) =EiJk pJbk",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In Cartesian tensor notation, the positively oriented orthonormal Frenet-Serret triad $(t^i, p^i, b^i)$ satisfies the cyclic cross-product relations $\\mathbf{t} = \\mathbf{p} \\times \\mathbf{b}$, $\\mathbf{p} = \\mathbf{b} \\times \\mathbf{t}$, and $\\mathbf{b} = \\mathbf{t} \\times \\mathbf{p}$, which translate directly to $t^i = \\epsilon_{ijk} p^j b^k$, $p^i = \\epsilon_{ijk} b^j t^k$, and $b^i = \\epsilon_{ijk} t^j p^k$. Thus all of (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q16",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q16.png",
        "question": "15. 16. 17. Which of the following is correct? (A) =EiJk pJbk",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Using the Serret-Frenet formulas ($t' = kp$, $p' = \\tau b - kt$, $b' = -\\tau p$), we have $t' = kp$, $t'' = -k^2 t + k' p + k\\tau b$, and $t''' = -3kk' t + (k'' - k^3 - k\\tau^2) p + (2k'\\tau + k\\tau') b$. Taking the scalar triple product in the positively oriented basis $(t, p, b)$ yields $\\epsilon_{ijk} t'^i t''^j t'''^k = k^3(k\\tau' - k'\\tau) = k^5 \\frac{d}{ds}\\left(\\frac{\\tau}{k}\\right)$ (for $k \\neq 0$), so both (B) and (C) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q17",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q17.png",
        "question": "15. 16. 17. Which of the following is correct? (A) =EiJk pJbk",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Using the Serret-Frenet formulas, $b' = -\\tau p$, $b'' = k\\tau t - \\tau' p - \\tau^2 b$, and $b''' = (k'\\tau + 2k\\tau') t + (k^2\\tau - \\tau'' + \\tau^3) p - 3\\tau\\tau' b$. Taking the scalar triple product in the positively oriented basis $(t, p, b)$ gives $\\epsilon_{ijk} b'^i b''^j b'''^k = \\tau^3(k'\\tau - k\\tau') = \\tau^5 \\frac{d}{ds}\\left(\\frac{k}{\\tau}\\right)$ (for $\\tau \\neq 0$), so both (A) and (B) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q18",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q18.png",
        "question": "17. The value of is equal to : (A) r3(ktr — kt')",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The curve passes through the origin $(0,0,0)$ uniquely at $t = 1$, where $\\dot{\\mathbf{r}}(1) = (4, 3, 2)$ and $\\ddot{\\mathbf{r}}(1) = (12, 6, 2) = 2(6, 3, 1)$. The plane having three-point contact (the osculating plane) is given by $[\\mathbf{R}, \\dot{\\mathbf{r}}(1), \\ddot{\\mathbf{r}}(1)] = 0$, i.e., $-3x + 8y - 6z = 0 \\iff 3x - 8y + 6z = 0$ (indeed, $3(t^4-1) - 8(t^3-1) + 6(t^2-1) = (t-1)^3(3t+1)$ has a triple root at $t=1$)."
      },
      {
        "id": "MAT303F_2025-26_Q19",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q19.png",
        "question": "19. 20. The value or the equation differential",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "With $\\rho = 1/k$, $\\sigma = 1/\\tau$, $\\frac{dx^i}{ds} = t^i$, and $\\frac{d^2 x^i}{ds^2} = \\frac{1}{\\rho} p^i$, we have $\\sigma \\frac{d}{ds}\\left(\\rho \\frac{d^2 x^i}{ds^2}\\right) = \\sigma \\frac{dp^i}{ds} = \\sigma\\left(\\frac{1}{\\sigma} b^i - \\frac{1}{\\rho} t^i\\right) = b^i - \\frac{\\sigma}{\\rho} t^i$. Differentiating and adding $\\frac{d}{ds}\\left(\\frac{\\sigma}{\\rho} t^i\\right)$ cancels $\\frac{\\sigma}{\\rho} t^i$ to leave $\\frac{db^i}{ds} = -\\frac{1}{\\sigma} p^i$, which cancels with $\\frac{\\rho}{\\sigma} \\frac{d^2 x^i}{ds^2} = \\frac{1}{\\sigma} p^i$ to yield $0$."
      },
      {
        "id": "MAT303F_2025-26_Q20",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q20.png",
        "question": "19. 20. The value or the equation differential",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The osculating plane at a point $x^i$ on $x^i = x^i(s)$ is spanned by the tangent $x'^j$ and principal-normal direction $x''^k$, so the displacement $(X^i - x^i)$ to a running point $X^i$ on the plane is coplanar with $x'^j$ and $x''^k$, giving $\\epsilon_{ijk}(X^i - x^i)x'^j x''^k = 0$. Options (A) and (B) omit one of the spanning derivatives, whereas (C) gives the complete scalar triple product condition."
      },
      {
        "id": "MAT303F_2025-26_Q21",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q21.png",
        "question": "21. (B) F + {ßy)7 = 0 one o ese The differential equation of geodesic on a surface x =",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A curve $u^\\alpha = u^\\alpha(s)$ parameterized by arc length $s$ on a surface with metric $g_{\\alpha\\beta}$ is a geodesic if and only if it satisfies the Euler–Lagrange equations for stationary arc length, $\\frac{d^2 u^\\alpha}{ds^2} + \\begin{Bmatrix} \\alpha \\\\ \\beta\\gamma \\end{Bmatrix} \\frac{du^\\beta}{ds} \\frac{du^\\gamma}{ds} = 0$, where $\\begin{Bmatrix} \\alpha \\\\ \\beta\\gamma \\end{Bmatrix}$ are the Christoffel symbols of the second kind. Options (A) and (B) are also index-inconsistent because $\\beta, \\gamma$ (or $\\gamma$) remain uncontracted."
      },
      {
        "id": "MAT303F_2025-26_Q22",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q22.png",
        "question": "The point p(xl) on the surfac€ x' xt(ua) is called regular point if : (4 IXX2*D",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A point $P(x^i)$ on a parametric surface $x^i = x^i(u^\\alpha)$ in $\\mathbb{R}^3$ is regular if the tangent vectors $X_1 = \\frac{\\partial x^i}{\\partial u^1}$ and $X_2 = \\frac{\\partial x^i}{\\partial u^2}$ are linearly independent (Jacobian rank $2$), which is equivalent to $X_1 \\times X_2 \\neq \\mathbf{0}$. Conversely, $X_1 \\times X_2 = \\mathbf{0}$ defines a singular point, and $X_1 \\cdot X_2 = 0$ merely indicates orthogonal coordinate curves."
      },
      {
        "id": "MAT303F_2025-26_Q23",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q23.png",
        "question": "The point p(xl) on the surfac€ x' xt(ua) is called regular point if : (4 IXX2*D",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Setting $(u^1, u^2) = (u, v)$, the tangent vectors are $\\mathbf{x}_1 = (1, 0, 2u)$ and $\\mathbf{x}_2 = (0, 1, -2v)$, giving $g_{11} = \\mathbf{x}_1 \\cdot \\mathbf{x}_1 = 1 + 4u^2$, $g_{12} = -4uv$, and $g_{22} = 1 + 4v^2$. Inverting the $2\\times 2$ metric matrix $(g_{\\alpha\\beta})$ with determinant $g = g_{11}g_{22} - g_{12}^2$ yields $g^{22} = \\frac{g_{11}}{g} = \\frac{1 + 4u^2}{g}$."
      },
      {
        "id": "MAT303F_2025-26_Q24",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q24.png",
        "question": "axi Where X1 = 922 : 1—4u2 (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Gaussian curvature $K$ is the determinant of the shape operator $(g^{\\alpha\\gamma}d_{\\gamma\\beta})$, which equals $\\frac{\\det(d_{\\alpha\\beta})}{\\det(g_{\\alpha\\beta})} = \\frac{d}{g}$. Expanding the $2\\times 2$ determinants $d = d_{11}d_{22} - d_{12}^2$ and $g = g_{11}g_{22} - g_{12}^2$ gives $K = \\frac{d_{11}d_{22} - d_{12}^2}{g_{11}g_{22} - g_{12}^2}$, so both (A) and (B) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q25",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q25.png",
        "question": "25. 26. 27. The Weingarten equation of the surface xi = xl(ua) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since $N^i N^i = 1$ and $N^i x^i_{,\\gamma} = 0$, surface covariant differentiation gives $N^i_{,\\alpha} N^i = 0$ (so $N^i_{,\\alpha} = C_\\alpha^\\beta x^i_{,\\beta}$) and $N^i_{,\\alpha} x^i_{,\\gamma} = -N^i x^i_{,\\alpha\\gamma} = -d_{\\alpha\\gamma}$ (consistent with $d_{\\alpha\\beta} = N^i x^i_{,\\alpha\\beta}$ in Q26 and Q27). Contracting $C_\\alpha^\\beta g_{\\beta\\gamma} = -d_{\\alpha\\gamma}$ with $g^{\\gamma\\lambda}$ yields Weingarten's equation $N^i_{,\\alpha} = -d_{\\alpha\\gamma} g^{\\gamma\\beta} x^i_{,\\beta}$."
      },
      {
        "id": "MAT303F_2025-26_Q26",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q26.png",
        "question": "25. 26. 27. The Weingarten equation of the surface xi = xl(ua) is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In Euclidean $\\mathbb{R}^3$ with Cartesian coordinates $x^i$, differentiating $g_{\\alpha\\gamma} = x^i_{,\\alpha} x^i_{,\\gamma}$ surface-covariantly gives $x^i_{,\\alpha\\beta} x^i_{,\\gamma} = 0$, so the second tensor derivative $x^i_{,\\alpha\\beta}$ is normal to the surface and hence proportional to the unit normal $N^i$: $x^i_{,\\alpha\\beta} = d_{\\alpha\\beta} N^i$. (In standard Indian tensor-calculus texts, this derivative formula is termed Gauss's equation of the surface.)"
      },
      {
        "id": "MAT303F_2025-26_Q27",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q27.png",
        "question": "27. 9434 The value of dap is : N xap (C) N' — x.aß",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Taking the Euclidean inner product of Gauss's formula $x^i_{,\\alpha\\beta} = d_{\\alpha\\beta} N^i$ with the unit normal $N^i$ (satisfying $N^i N^i = 1$ in Cartesian coordinates) directly gives the second fundamental tensor component $d_{\\alpha\\beta} = N^i x^i_{,\\alpha\\beta}$ (with Cartesian summation over $i$)."
      },
      {
        "id": "MAT303F_2025-26_Q28",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q28.png",
        "question": "27. 9434 The value of dap is : N xap (C) N' — x.aß",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $\\mathbf{x}(u^1, u^2) = (u^1 \\cos u^2, u^1 \\sin u^2, f(u^1))$, we have $\\mathbf{x}_1 = (\\cos u^2, \\sin u^2, f'(u^1))$, $\\mathbf{x}_2 = (-u^1 \\sin u^2, u^1 \\cos u^2, 0)$, so the unit normal is $\\mathbf{N} = \\frac{(-f'(u^1)\\cos u^2, -f'(u^1)\\sin u^2, 1)}{\\sqrt{1 + [f'(u^1)]^2}}$ (for $u^1 > 0$, up to sign). Since $\\frac{\\partial^2 \\mathbf{x}}{\\partial u^1 \\partial u^2} = (-\\sin u^2, \\cos u^2, 0)$ and $\\mathbf{N} \\cdot \\mathbf{x}_\\gamma = 0$, we obtain $d_{12} = \\mathbf{N} \\cdot \\frac{\\partial^2 \\mathbf{x}}{\\partial u^1 \\partial u^2} = 0$."
      },
      {
        "id": "MAT303F_2025-26_Q29",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q29.png",
        "question": "29. The necessary and sufficient condition that a surface bc plane is that : (B) dap = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "If a surface lies in a plane, its unit normal $\\mathbf{N}$ is constant, so $N^i_{,\\alpha} = 0$ and thus $d_{\\alpha\\beta} = N^i x^i_{,\\alpha\\beta} = -N^i_{,\\alpha} x^i_{,\\beta} = 0$ identically. Conversely, on a connected regular surface, $d_{\\alpha\\beta} = 0$ implies $N^i_{,\\alpha} = -d_{\\alpha\\gamma}g^{\\gamma\\beta}x^i_{,\\beta} = 0$ by Weingarten's equation, so $\\mathbf{N} = \\mathbf{c}$ is constant and $\\frac{\\partial}{\\partial u^\\alpha}(\\mathbf{c}\\cdot \\mathbf{x}) = \\mathbf{c}\\cdot\\mathbf{x}_{,\\alpha} = 0$, forcing $\\mathbf{c}\\cdot\\mathbf{x} = \\text{const}$ (a plane)."
      },
      {
        "id": "MAT303F_2025-26_Q30",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q30.png",
        "question": "29. The necessary and sufficient condition that a surface bc plane is that : (B) dap = 1",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Let $F(x, y, z) = x^2 + y^2 - z = 0$. At $P(1, -1, 2)$ (which satisfies $1^2 + (-1)^2 = 2$), the gradient is $\\nabla F(P) = (2x, 2y, -1)|_{(1,-1,2)} = (2, -2, -1)$, so the tangent plane is $2(x - 1) - 2(y + 1) - 1(z - 2) = 0$, which simplifies to $2x - 2y - z - 2 = 0$."
      },
      {
        "id": "MAT303F_2025-26_Q31",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q31.png",
        "question": "31. 12. Which of the following is correct? (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a 2-dimensional surface with metric $g_{\\alpha\\beta}$ and determinant $g = g_{11}g_{22} - g_{12}^2 > 0$, the covariant permutation tensor is $e_{\\alpha\\beta} = \\sqrt{g}\\,\\epsilon_{\\alpha\\beta}$. Raising both indices gives $e^{\\alpha\\beta} = g^{\\alpha\\gamma}g^{\\beta\\delta}e_{\\gamma\\delta} = \\det(g^{-1})\\sqrt{g}\\,\\epsilon^{\\alpha\\beta} = \\frac{\\epsilon^{\\alpha\\beta}}{\\sqrt{g}}$, confirming (B). Then $e^{\\alpha\\beta}e_{\\alpha\\beta} = e^{12}e_{12} + e^{21}e_{21} = 1 + 1 = 2$ (confirming (A)), and checking all index combinations yields $e_{\\alpha\\beta}e_{\\gamma\\delta} = g_{\\alpha\\gamma}g_{\\beta\\delta} - g_{\\alpha\\delta}g_{\\beta\\gamma}$ (confirming (C)); hence all three are correct."
      },
      {
        "id": "MAT303F_2025-26_Q32",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q32.png",
        "question": "31. Which of the following is correct? (A) (C) (12)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the standard tensor index-raising rule using the contravariant metric $g^{ij}$, $e_{\\gamma\\delta} g^{\\alpha\\gamma} g^{\\beta\\delta} = e^{\\alpha\\beta}$. Explicitly, for $(\\alpha,\\beta)=(1,2)$, $e_{\\gamma\\delta}g^{1\\gamma}g^{2\\delta} = e_{12}(g^{11}g^{22} - (g^{12})^2) = \\sqrt{g}\\cdot\\frac{1}{g} = \\frac{1}{\\sqrt{g}} = e^{12}$, and similarly for the remaining index pairs."
      },
      {
        "id": "MAT303F_2025-26_Q33",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q33.png",
        "question": "For the surface xi = (b + acos ul) COS u2, x2 = (b + a cos tat) sin u2, X3 = asin ui then the value of gng ¯ 912 is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Computing the tangent vectors $X_1 = (-a\\sin u^1\\cos u^2,\\, -a\\sin u^1\\sin u^2,\\, a\\cos u^1)$ and $X_2 = (-(b+a\\cos u^1)\\sin u^2,\\, (b+a\\cos u^1)\\cos u^2,\\, 0)$ yields $g_{11} = X_1\\cdot X_1 = a^2$, $g_{12} = X_1\\cdot X_2 = 0$, $g_{22} = X_2\\cdot X_2 = (b+a\\cos u^1)^2$, and $g = g_{11}g_{22} - g_{12}^2 = a^2(b+a\\cos u^1)^2$. Thus $g_{11}g - g_{12} = a^2 \\cdot a^2(b+a\\cos u^1)^2 - 0 = a^4(b+a\\cos u^1)^2$."
      },
      {
        "id": "MAT303F_2025-26_Q34",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q34.png",
        "question": "—a ne value of Eaß MGN is : (A) xaxXß (B) xa+Xß (C) xp—xa",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a surface in $\\mathbb{R}^3$, the unit normal is $N = \\frac{X_1 \\times X_2}{|X_1 \\times X_2|}$ with $|X_1 \\times X_2| = \\sqrt{g_{11}g_{22} - g_{12}^2} = \\sqrt{g}$, so $X_1 \\times X_2 = \\sqrt{g}\\,N$. Checking all index pairs $\\alpha,\\beta \\in \\{1,2\\}$ using the antisymmetry of $\\epsilon_{\\alpha\\beta}$ and the cross product gives $\\epsilon_{\\alpha\\beta}\\sqrt{g}\\,N = X_\\alpha \\times X_\\beta$."
      },
      {
        "id": "MAT303F_2025-26_Q35",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q35.png",
        "question": "—a ne value of Eaß MGN is : (A) xaxXß (B) xa+Xß (C) xp—xa",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By definition of the 2-dimensional permutation symbols $\\epsilon_{\\alpha\\beta}$ and $\\epsilon^{\\alpha\\beta}$, components with repeated indices vanish ($\\epsilon_{11}=\\epsilon_{22}=\\epsilon^{11}=\\epsilon^{22}=0$), the even permutation $(1,2)$ gives $+1$ ($\\epsilon_{12}=\\epsilon^{12}=1$), and the odd permutation $(2,1)$ gives $-1$ ($\\epsilon_{21}=\\epsilon^{21}=-1$). Hence (A), (B), and (C) are all true."
      },
      {
        "id": "MAT303F_2025-26_Q36",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q36.png",
        "question": "36. 37. For the parametric curve, which of the following is correct ? 36.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The angle $\\theta \\in (0,\\pi)$ between the parametric coordinate curves ($u^2=\\text{const}$ with tangent $X_1$ and $u^1=\\text{const}$ with tangent $X_2$) satisfies $\\cos\\theta = \\frac{X_1\\cdot X_2}{|X_1|\\,|X_2|} = \\frac{g_{12}}{\\sqrt{g_{11}g_{22}}}$, proving (A). Since $\\sin\\theta > 0$ and $g = g_{11}g_{22}-g_{12}^2$, we have $\\sin\\theta = \\sqrt{1-\\cos^2\\theta} = \\sqrt{\\frac{g_{11}g_{22}-g_{12}^2}{g_{11}g_{22}}} = \\sqrt{\\frac{g}{g_{11}g_{22}}}$, proving (B)."
      },
      {
        "id": "MAT303F_2025-26_Q37",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q37.png",
        "question": "36. 37. For the parametric curve, which of the following is correct ? 36.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "At a regular point on a surface ($g_{11}>0$, $g_{22}>0$), the angle $\\theta$ between the two parametric curves satisfies $\\cos\\theta = \\frac{g_{12}}{\\sqrt{g_{11}g_{22}}}$. Therefore, the parametric curves are orthogonal ($\\theta = \\frac{\\pi}{2}$, $\\cos\\theta = 0$) if and only if $g_{12} = 0$."
      },
      {
        "id": "MAT303F_2025-26_Q38",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q38.png",
        "question": "37. 38. (D) None of these The necessary and sufficient condition that the parametric",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A surface in $\\mathbb{R}^3$ ($i=1,2,3$) is a 2-dimensional locus parameterized by two independent parameters $(u^1, u^2)$, written $x^i = x^i(u^\\alpha)$ with $\\alpha=1,2$. Equations (A) and (C) depend on a single parameter ($t$ or $s$) and represent curves, whereas (D) $F(x^i)=0$ is an implicit equation rather than a parametric representation."
      },
      {
        "id": "MAT303F_2025-26_Q39",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q39.png",
        "question": "39. k = kn cos 9 0 If k and kn are curvature of oblique and normal section",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Meusnier's theorem, the normal curvature $k_n$ along a tangent direction $\\mathbf{t}$ is the projection of the curvature vector $\\mathbf{k} = k\\mathbf{n}$ of an oblique section onto the surface unit normal $\\mathbf{N}$ (which lies in the normal section plane making angle $\\theta$ with the oblique section plane), yielding $k_n = \\mathbf{k}\\cdot\\mathbf{N} = k\\cos\\theta$."
      },
      {
        "id": "MAT303F_2025-26_Q40",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q40.png",
        "question": "39. k = kn cos 9 If k and kn are curvature of oblique and normal section through the same tangent line",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Differentiating with respect to $u^1$ gives $\\frac{\\partial x^1}{\\partial u^1} = -a\\sin u^1\\cos u^2$, $\\frac{\\partial x^2}{\\partial u^1} = a\\cos u^1\\cos u^2$, and $\\frac{\\partial x^3}{\\partial u^1} = 0$. Hence $g_{11} = \\sum_{i=1}^3\\left(\\frac{\\partial x^i}{\\partial u^1}\\right)^2 = a^2\\cos^2 u^2(\\sin^2 u^1 + \\cos^2 u^1) = a^2\\cos^2 u^2$."
      },
      {
        "id": "MAT303F_2025-26_Q41",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q41.png",
        "question": "(D) k = kn cos 0 For. the surface x1 = a cos ul cosu 2 xz = asin ul cosu",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a surface $\\mathbf{x}(u^1,u^2)$ with tangent vectors $X_\\alpha = \\partial\\mathbf{x}/\\partial u^\\alpha$, the first fundamental tensor is $g_{\\alpha\\beta} = X_\\alpha \\cdot X_\\beta$, so (C) $g_{12} = X_1 \\cdot X_2$ holds. Its determinant satisfies $g = g_{11}g_{22} - g_{12}^2 = |X_1|^2|X_2|^2 - (X_1\\cdot X_2)^2 = |X_1 \\times X_2|^2$, giving (B) $\\sqrt{g} = |X_1 \\times X_2|$, and inverting $(g_{\\alpha\\beta})$ yields (A) $g^{22} = g_{11}/g = (X_1 \\cdot X_1)/g$. Hence all three statements (A), (B), and (C) are correct."
      },
      {
        "id": "MAT303F_2025-26_Q42",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q42.png",
        "question": "42. For the surface z = loge cosy loge cos x Then thc value of-....--....-.Z is 42.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For the surface $z = \\ln\\cos y - \\ln\\cos x$ (Scherk's minimal surface), $p = z_x = \\tan x$, $q = z_y = -\\tan y$, $r = z_{xx} = \\sec^2 x = 1+p^2$, $s = z_{xy} = 0$, and $t = z_{yy} = -\\sec^2 y = -(1+q^2)$. With $g_{11}=1+p^2$, $g_{12}=pq$, $g_{22}=1+q^2$, and $g = 1+p^2+q^2$, the mean curvature is $\\frac{1}{2}g^{\\alpha\\beta}d_{\\alpha\\beta} = \\pm\\frac{(1+q^2)r - 2pqs + (1+p^2)t}{2g^{3/2}} = \\pm\\frac{(1+q^2)(1+p^2) - (1+p^2)(1+q^2)}{2g^{3/2}} = 0$."
      },
      {
        "id": "MAT303F_2025-26_Q43",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q43.png",
        "question": "42. 43. For the surface z = loge cosy loge cos x Then the value of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "With surface tangent vectors $X_1 = (\\partial x^i/\\partial u^1)$ and $X_2 = (\\partial x^i/\\partial u^2)$, the unit surface normal vector $\\mathbf{N} = (N^i)$ is orthogonal to both $X_1$ and $X_2$ and normalized to unit length, which is $\\frac{X_1 \\times X_2}{|X_1 \\times X_2|}$. Option (A) lacks the $\\sin\\theta$ factor in the denominator and is not unit length in general, while (C) lies in the tangent plane."
      },
      {
        "id": "MAT303F_2025-26_Q44",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q44.png",
        "question": "Thc value of Ni is : 43. (A) IxtllX21 x, xxz",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For the surface $x^i = x^i(u^\\alpha)$ ($\\alpha,\\beta=1,2$; $i=1,2,3$), the squared arc element is $ds^2 = \\sum_{i=1}^3 (dx^i)^2 = \\sum_{i=1}^3 \\frac{\\partial x^i}{\\partial u^\\alpha}\\frac{\\partial x^i}{\\partial u^\\beta} du^\\alpha du^\\beta = g_{\\alpha\\beta} du^\\alpha du^\\beta$, where $g_{\\alpha\\beta}$ is the first fundamental metric tensor. Options (A)–(C) omit $g_{\\alpha\\beta}$ or replace multiplication with subtraction."
      },
      {
        "id": "MAT303F_2025-26_Q45",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q45.png",
        "question": "The necessary and sufficient condition that the parametric ua = constant be curve geodesics is that (a = 1.2) :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Along a parametric curve $u^\\alpha = \\text{constant}$ ($\\alpha \\neq \\beta$), we have $du^\\alpha/ds = 0$ and $du^\\beta/ds = g_{\\beta\\beta}^{-1/2} \\neq 0$, so the $\\alpha$-component of the geodesic equation $\\frac{d^2 u^\\gamma}{ds^2} + \\left\\{\\begin{smallmatrix}\\gamma\\\\\\lambda\\mu\\end{smallmatrix}\\right\\}\\frac{du^\\lambda}{ds}\\frac{du^\\mu}{ds} = 0$ reduces to $\\left\\{\\begin{smallmatrix}\\alpha\\\\\\beta\\beta\\end{smallmatrix}\\right\\}(du^\\beta/ds)^2 = 0$, i.e., $\\left\\{\\begin{smallmatrix}\\alpha\\\\\\beta\\beta\\end{smallmatrix}\\right\\} = 0$ ($\\alpha \\neq \\beta$). Conversely, $\\left\\{\\begin{smallmatrix}\\alpha\\\\\\beta\\beta\\end{smallmatrix}\\right\\} = 0$ implies $[\\beta\\beta,\\alpha] = \\frac{g_{\\alpha\\beta}}{g_{\\beta\\beta}}[\\beta\\beta,\\beta]$, which yields $\\left\\{\\begin{smallmatrix}\\beta\\\\\\beta\\beta\\end{smallmatrix}\\right\\} = \\frac{1}{2g_{\\beta\\beta}}\\frac{\\partial g_{\\beta\\beta}}{\\partial u^\\beta}$ and makes the $\\beta$-component hold identically."
      },
      {
        "id": "MAT303F_2025-26_Q46",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q46.png",
        "question": "The necessary and sufficient condition that the parametric ua = constant be curve geodesics is that (a = 1.2) :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "By the Serret-Frenet formulas with $\\kappa = 1/\\rho$ and $\\tau = 1/\\sigma$, $x'^i = t^i$, $x''^i = \\frac{1}{\\rho}n^i$, and $x'''^i = -\\frac{1}{\\rho^2}t^i - \\frac{\\rho'}{\\rho^2}n^i \\pm \\frac{1}{\\rho\\sigma}b^i$, which gives $x'''^i x'''^i = \\frac{1}{\\rho^2\\sigma^2} + \\frac{1 + \\rho'^2}{\\rho^4}$. However, both English and Hindi print $\\frac{1}{\\rho^2\\sigma^2} + \\frac{1 + \\rho'^2}{\\rho^2}$ (with $\\rho^2$ instead of $\\rho^4$ in the second denominator), which is dimensionally inconsistent ($[L^{-4}] + [L^{-2}]$) and strictly equals none of (A)–(C), creating an irreconcilable conflict between the literally valid `(D) None of these` and the intended textbook formula `(C)`."
      },
      {
        "id": "MAT303F_2025-26_Q47",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q47.png",
        "question": "O fora (D) None of these The value of 46. 47.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the Serret–Frenet equation $\\mathbf{b}' = -\\tau\\mathbf{n}$ (or $+\\tau\\mathbf{n}$), a regular curve lies in a plane if and only if its binormal vector $\\mathbf{b}$ is constant, i.e., $\\mathbf{b}' = \\mathbf{0}$, which holds if and only if the torsion satisfies $\\tau = 0$ everywhere along the curve."
      },
      {
        "id": "MAT303F_2025-26_Q48",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q48.png",
        "question": "48. 49. A necessary and sufficient condition for a curve to be a straight line is that the curvature",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Since curvature is $k = |\\mathbf{t}'(s)| = |\\mathbf{r}''(s)|$, a smooth curve satisfies $k = 0$ at all points if and only if $\\mathbf{r}''(s) = \\mathbf{0}$ identically, which integrates to $\\mathbf{r}(s) = \\mathbf{a}s + \\mathbf{b}$ (a straight line)."
      },
      {
        "id": "MAT303F_2025-26_Q49",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q49.png",
        "question": "48. 49. A necessary and sufficient condition for a curve to be a straight line is that the curvature",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Comparing $x^3 = bt$ with the endpoints $(a,0,0)$ and $(a,0,2\\pi b)$ gives $t = 0$ to $t = 2\\pi$ (for $b \\neq 0$). Since $|d\\mathbf{x}/dt| = \\sqrt{(-a\\sin t)^2 + (a\\cos t)^2 + b^2} = \\sqrt{a^2 + b^2}$, the arc length is $\\int_0^{2\\pi} \\sqrt{a^2 + b^2}\\,dt = 2\\pi\\sqrt{a^2 + b^2}$."
      },
      {
        "id": "MAT303F_2025-26_Q50",
        "year": "2025-26",
        "course_code": "MAT303F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/MAT303F/2025-26/Q50.png",
        "question": "(B) (D) The normal curvature kn at point P of the surface in the direction 50.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The normal curvature $k_n$ at $P$ in the tangent direction $du^\\alpha$ is the ratio of the second fundamental form to the first fundamental form, $k_n = \\frac{d_{\\alpha\\beta}du^\\alpha du^\\beta}{g_{\\alpha\\beta}du^\\alpha du^\\beta}$ (which is (B)). Multiplying both sides by $g_{\\alpha\\beta}du^\\alpha du^\\beta > 0$ yields the equivalent equation $(d_{\\alpha\\beta} - k_n g_{\\alpha\\beta})du^\\alpha du^\\beta = 0$ (which is (C)), so both (B) and (C) are correct."
      }
    ]
  },
  "PHY301F_2023-24": {
    "id": "PHY301F_2023-24",
    "name": "PHY301F: Classical & Statistical Mechanics (2023-24)",
    "course_code": "PHY301F",
    "course_title": "Classical & Statistical Mechanics",
    "subject": "Physics",
    "year": "2023-24",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/4bfSW7rHfxU?si=KY4mjSSSTpoAZaZL",
        "yt_id": "4bfSW7rHfxU"
      }
    ],
    "questions": [
      {
        "id": "PHY301F_2023-24_Q1",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q01.png",
        "question": "Lagrange's equation of motion is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a holonomic conservative system with Lagrangian $L(q_j, \\dot{q}_j, t)$, the Euler-Lagrange equation of motion is $\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = 0$."
      },
      {
        "id": "PHY301F_2023-24_Q2",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q02.png",
        "question": "If rotation coordinate is cyclic, the component of applied torque along axis of rotation has value :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "If the rotation angle $\\theta$ is a cyclic (ignorable) coordinate, $\\frac{\\partial L}{\\partial \\theta} = 0$. By Lagrange's equation, the generalized force along $\\theta$—which is the component of applied torque along the axis of rotation—equals $\\dot{p}_\\theta = \\tau_\\theta = 0$."
      },
      {
        "id": "PHY301F_2023-24_Q3",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q03.png",
        "question": "For ignorable coordinates :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "An ignorable (cyclic) coordinate $q_k$ does not appear explicitly in the Lagrangian, so $\\frac{\\partial L}{\\partial q_k} = 0$. Lagrange's equation gives $\\frac{dp_k}{dt} = 0$, meaning the conjugate generalized momentum $p_k$ is conserved."
      },
      {
        "id": "PHY301F_2023-24_Q4",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q04.png",
        "question": "Lagrangian for conservative system is given by L = T - V, where potential energy V is function of :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a standard conservative system, the potential energy $V = V(q_1, q_2, \\dots, q_n)$ depends only on the generalized coordinates (not on velocities or time explicitly)."
      },
      {
        "id": "PHY301F_2023-24_Q5",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q05.png",
        "question": "Lagrange's equation put special attention on _____",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Whereas Newtonian mechanics is formulated in terms of vector force and acceleration, Lagrangian mechanics is based on scalar energy ($T, V$) and work (virtual work / d'Alembert's principle)."
      },
      {
        "id": "PHY301F_2023-24_Q6",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q06.png",
        "question": "A mass m, is sliding without friction down an inclined plane as shown in the figure. The equation of motion for this is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Taking the generalized coordinate $x$ downward along the frictionless incline of angle $\\theta$, $L = \\frac{1}{2}m\\dot{x}^2 + mgx\\sin\\theta$, giving $m\\ddot{x} = mg\\sin\\theta \\implies \\ddot{x} = g\\sin\\theta$. Options A and B are also dimensionally incorrect."
      },
      {
        "id": "PHY301F_2023-24_Q7",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q07.png",
        "question": "This is not a central force :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Gravitational ($\\propto 1/r^2$), Coulomb ($\\propto 1/r^2$), and London/van der Waals dispersion forces between neutral atoms ($\\propto 1/r^7$) are all central forces directed along the line joining the particles and depending only on $r$. The magnetic force between two current-carrying loops depends on the orientations of the loops (magnetic dipole-dipole interaction) and is therefore non-central."
      },
      {
        "id": "PHY301F_2023-24_Q8",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q08.png",
        "question": "Reduced mass mu can be written as :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The reduced mass of a two-body system with masses $m_1$ and $m_2$ is defined by $\\frac{1}{\\mu} = \\frac{1}{m_1} + \\frac{1}{m_2}$, which gives $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$."
      },
      {
        "id": "PHY301F_2023-24_Q9",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q09.png",
        "question": "Which Kepler's law is true for any central force ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Kepler's Second Law (constant areal velocity $\\frac{dA}{dt} = \\frac{L}{2m}$) is a direct consequence of conservation of angular momentum, which holds for every central force. The First and Third laws require an inverse-square force."
      },
      {
        "id": "PHY301F_2023-24_Q10",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q10.png",
        "question": "Under central force f(r) proportional to r^n, the condition for stability of circular orbits is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For an attractive central force $f(r) = -k r^n$, the effective potential $V_{\\text{eff}}(r) = V(r) + \\frac{L^2}{2mr^2}$ has a stable minimum at a circular orbit $r_0$ if and only if $3 + \\frac{r_0 f'(r_0)}{f(r_0)} > 0 \\implies 3 + n > 0 \\implies n > -3$."
      },
      {
        "id": "PHY301F_2023-24_Q11",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q11.png",
        "question": "According to Kepler, planets move around the Sun in which type of orbit ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Kepler's First Law states that every planet moves around the Sun in an elliptical orbit with the Sun situated at one of its foci."
      },
      {
        "id": "PHY301F_2023-24_Q12",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q12.png",
        "question": "Under central force f(r) proportional to r^n, the closed orbits exist only for :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Bertrand's theorem, the only central force laws $f(r) \\propto r^n$ for which all bound orbits are closed are Hooke's law ($n = 1$, isotropic harmonic oscillator) and the inverse-square law ($n = -2$, Kepler problem)."
      },
      {
        "id": "PHY301F_2023-24_Q13",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q13.png",
        "question": "If a system has N particles, then the phase space has dimensions :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Each unconstrained particle in 3D space has 3 position coordinates and 3 conjugate momentum components, so a system of $N$ particles has a $6N$-dimensional phase space ($\\Gamma$-space)."
      },
      {
        "id": "PHY301F_2023-24_Q14",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q14.png",
        "question": "Hamiltonian H = T + V = E total energy. This is true only for system which is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The Hamiltonian equals the total mechanical energy $H = T + V = E$ for a conservative system with scleronomic (time-independent) constraints, where $V$ depends only on coordinates and $T$ is a homogeneous quadratic function of generalized velocities."
      },
      {
        "id": "PHY301F_2023-24_Q15",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q15.png",
        "question": "Hamilton's equation of motion are :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Hamilton's canonical equations of motion are $\\dot{q}_j = \\frac{\\partial H}{\\partial p_j}$ and $\\dot{p}_j = -\\frac{\\partial H}{\\partial q_j}$."
      },
      {
        "id": "PHY301F_2023-24_Q16",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q16.png",
        "question": "Hamiltonian H is defined as :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The Hamiltonian is obtained from the Lagrangian via the Legendre transformation $H = \\sum_j p_j \\dot{q}_j - L$."
      },
      {
        "id": "PHY301F_2023-24_Q17",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q17.png",
        "question": "If q_j is cyclic coordinate in Hamiltonian, then conjugate momentum p_j, to ignorable coordinate, must be :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "If $q_j$ is cyclic in $H$, then $\\frac{\\partial H}{\\partial q_j} = 0$. By Hamilton's equation $\\dot{p}_j = -\\frac{\\partial H}{\\partial q_j} = 0$, so $p_j$ is a constant of motion."
      },
      {
        "id": "PHY301F_2023-24_Q18",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q18.png",
        "question": "At temperature 'T' a system of N particles has two energy states E_1 and E_2. What is the ratio of number of particles in the two states ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the Boltzmann distribution (for non-degenerate or equally degenerate states), $n_i \\propto e^{-E_i/kT}$, hence $\\frac{n_2}{n_1} = \\frac{e^{-E_2/kT}}{e^{-E_1/kT}} = \\exp\\left(\\frac{E_1 - E_2}{kT}\\right)$."
      },
      {
        "id": "PHY301F_2023-24_Q19",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q19.png",
        "question": "Which of the following particles necessarily follows Bose-Einstein statistics ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Photons have integer spin ($s = 1$) and are bosons obeying Bose-Einstein statistics. Protons and neutrons are spin-$1/2$ fermions (Fermi-Dirac statistics), while dust is macroscopic/classical."
      },
      {
        "id": "PHY301F_2023-24_Q20",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q20.png",
        "question": "Quantum particles are :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In quantum statistical mechanics, identical particles (bosons and fermions) are fundamentally indistinguishable due to overlapping wavefunctions."
      },
      {
        "id": "PHY301F_2023-24_Q21",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q21.png",
        "question": "The representation of Bose - Einstein distribution is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The Bose-Einstein distribution has $-1$ in the denominator, $n_i = \\frac{g_i}{e^{(E_i - \\mu)/kT} - 1}$, distinguishing it from Fermi-Dirac ($+1$, option B) and Maxwell-Boltzmann (no $\\pm 1$, option A). Although the exam prints $\\mu N$ instead of $\\mu$ uniformly in all four options, D is unambiguously the intended Bose-Einstein form."
      },
      {
        "id": "PHY301F_2023-24_Q22",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q22.png",
        "question": "For any non-zero temperature the probability of occupancy of states at Fermi energy is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Fermi-Dirac occupancy function is $f(E) = \\frac{1}{e^{(E - E_F)/kT} + 1}$. At $E = E_F$ for any $T > 0$, $e^0 = 1$, giving $f(E_F) = \\frac{1}{1 + 1} = \\frac{1}{2}$."
      },
      {
        "id": "PHY301F_2023-24_Q23",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q23.png",
        "question": "In a Fermi-Dirac system if all states with energy greater than Fermi energy are empty then the temperature will be :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Only at absolute zero ($T = 0\\text{ K}$) does the Fermi-Dirac distribution become a sharp step function with $f(E) = 1$ for $E < E_F$ and $f(E) = 0$ for $E > E_F$. At any $T > 0$, states above $E_F$ have nonzero occupation probability."
      },
      {
        "id": "PHY301F_2023-24_Q24",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q24.png",
        "question": "At very high energies, electrons follow the distribution ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Electrons follow the Fermi-Dirac distribution $n(E) = \\frac{g}{e^{(E-\\mu)/kT} + 1}$. At very high energies ($E \\gg \\mu, kT$), $e^{(E-\\mu)/kT} \\gg 1$, so the $+1$ is negligible and the distribution reduces to the Maxwell-Boltzmann tail $n(E) \\propto g e^{-E/kT}$."
      },
      {
        "id": "PHY301F_2023-24_Q25",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q25.png",
        "question": "Consider Z to be the partition function of a canonical ensemble. The average energy of the system will be : (beta = 1/kT)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since $Z = \\sum_i e^{-\\beta E_i}$, differentiating with respect to $\\beta$ gives $\\frac{\\partial Z}{\\partial \\beta} = -\\sum_i E_i e^{-\\beta E_i}$, so the average energy is $\\langle E \\rangle = \\frac{\\sum_i E_i e^{-\\beta E_i}}{Z} = -\\frac{1}{Z}\\frac{\\partial Z}{\\partial \\beta} = -\\frac{\\partial \\ln Z}{\\partial \\beta}$."
      },
      {
        "id": "PHY301F_2023-24_Q26",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q26.png",
        "question": "Concept of negative temperature is possible in systems that have :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since $\\frac{1}{T} = \\left(\\frac{\\partial S}{\\partial U}\\right)_{V,N}$, negative absolute temperature ($T < 0$) requires entropy to decrease as energy increases. This can only occur in systems whose energy spectrum has an upper bound (such as nuclear spin systems in a magnetic field)."
      },
      {
        "id": "PHY301F_2023-24_Q27",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q27.png",
        "question": "According to Planck's law, as the temperature of black body increases the peak of the curve shifts towards :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By Wien's displacement law (a consequence of Planck's radiation law), $\\lambda_{\\max} T = b = \\text{constant}$. As $T$ increases, $\\lambda_{\\max}$ decreases, shifting the peak toward lower wavelength (and higher frequency)."
      },
      {
        "id": "PHY301F_2023-24_Q28",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q28.png",
        "question": "The wave function of fermions is not :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the spin-statistics theorem / Pauli exclusion principle, the total wave function of identical fermions must be antisymmetric under particle exchange, so it is not symmetric. Well-behaved wave functions are continuous, single-valued, and differentiable."
      },
      {
        "id": "PHY301F_2023-24_Q29",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q29.png",
        "question": "Hamilton's equation of motion is differential equation of the order of :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Hamilton's canonical equations ($\\dot{q}_j = \\partial H/\\partial p_j$, $\\dot{p}_j = -\\partial H/\\partial q_j$) form a coupled system of $2n$ first-order differential equations."
      },
      {
        "id": "PHY301F_2023-24_Q30",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q30.png",
        "question": "By definition, a virtual infinitesimal displacement is given by delta x_i = dx_i with ;",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A virtual displacement $\\delta x_i$ is an arbitrary infinitesimal displacement compatible with the constraints at a fixed instant of time, i.e., with $dt = 0$."
      },
      {
        "id": "PHY301F_2023-24_Q31",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q31.png",
        "question": "The D' Alembert's principle is expressed as :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "D'Alembert's principle states that the total virtual work done by the effective (applied minus inertial) forces vanishes: $\\sum_i (\\vec{F}_i^{(a)} - \\dot{\\vec{p}}_i) \\cdot \\delta\\vec{r}_i = 0$."
      },
      {
        "id": "PHY301F_2023-24_Q32",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q32.png",
        "question": "The principle of virtual work is expressed as sum_i F . delta r_i = 0, where F is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a system in static equilibrium with workless (ideal) constraints ($\\sum_i \\vec{f}_i \\cdot \\delta\\vec{r}_i = 0$), the principle of virtual work reduces to $\\sum_i \\vec{F}_i^{(a)} \\cdot \\delta\\vec{r}_i = 0$, where $\\vec{F}_i^{(a)}$ is the applied force."
      },
      {
        "id": "PHY301F_2023-24_Q33",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q33.png",
        "question": "If total work done is zero for a pendulum with fixed length, then the constraints are :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A rigid pendulum of fixed length $l$ satisfies the equality $x^2 + y^2 = l^2$ (holonomic and bilateral), which is independent of time (scleronomic), and zero work done by constraint forces means conservative/workless."
      },
      {
        "id": "PHY301F_2023-24_Q34",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q34.png",
        "question": "For a system of n particles, subjected to k independent constraints, the degree of freedom is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A system of $n$ particles in 3D has $3n$ Cartesian coordinates; $k$ independent holonomic constraints reduce the number of independent degrees of freedom to $3n - k$."
      },
      {
        "id": "PHY301F_2023-24_Q35",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q35.png",
        "question": "A generalized coordinate has dimensions of momentum. Then the generalized velocity will have dimensions of :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Generalized velocity is the time derivative $\\dot{q} = \\frac{dq}{dt}$. If $[q] = [\\text{momentum}] = MLT^{-1}$, then $[\\dot{q}] = MLT^{-2} = [\\text{Force}]$."
      },
      {
        "id": "PHY301F_2023-24_Q36",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q36.png",
        "question": "The generalized coordinates can be :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Generalized coordinates are any set of independent parameters (curvilinear coordinates, lengths, angles, dimensionless parameters, or combinations thereof) that uniquely specify the system's configuration."
      },
      {
        "id": "PHY301F_2023-24_Q37",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q37.png",
        "question": "Which of the following is not a macroscopic observable ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Temperature ($T$), entropy ($S$), and volume ($V$) are macroscopic thermodynamic state variables, whereas particle momentum ($p$) is a microscopic phase-space variable."
      },
      {
        "id": "PHY301F_2023-24_Q38",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q38.png",
        "question": "'Studying all possible properties of a system in time is equivalent to studying a very large number of identical systems simultaneously.' This statement implies :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "This is the statement of the ergodic hypothesis: the long-time average of an observable for a single system equals its ensemble average over a large collection of identical copies."
      },
      {
        "id": "PHY301F_2023-24_Q39",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q39.png",
        "question": "For a two particle system the unit of phase space element is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Each conjugate pair $dq_i\\,dp_i$ has units of action ($\\text{J}\\cdot\\text{s}$). A two-particle system in 3D has $f = 3 \\times 2 = 6$ degrees of freedom (12D phase space), so the phase space volume element has units $(\\text{J}\\cdot\\text{s})^6 = \\text{Joule}^6\\text{-Sec}^6$."
      },
      {
        "id": "PHY301F_2023-24_Q40",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q40.png",
        "question": "The trajectory in phase space for a 1-D simple harmonic oscillator is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "From $\\frac{p^2}{2m} + \\frac{1}{2}kx^2 = E$, the phase-space trajectory in the $(x, p)$ plane is an ellipse. For $p > 0$, $\\dot{x} = p/m > 0$ (moving right); for $x > 0$, $\\dot{p} = -kx < 0$ (moving down). Hence the point traverses the ellipse clockwise."
      },
      {
        "id": "PHY301F_2023-24_Q41",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q41.png",
        "question": "According to Liouville's Theorem the density of systems in phase space :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Liouville's theorem states that $\\frac{d\\rho}{dt} = 0$: the density of representative phase points along any Hamiltonian trajectory in phase space remains constant (invariant) in time."
      },
      {
        "id": "PHY301F_2023-24_Q42",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q42.png",
        "question": "At equilibrium, volume remains constant in :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Volume $V$ is held fixed in all three standard ensembles: microcanonical $(N, V, E)$, canonical $(N, V, T)$, and grand canonical $(\\mu, V, T)$."
      },
      {
        "id": "PHY301F_2023-24_Q43",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q43.png",
        "question": "A system in which only energy exchange with surrounding is possible can be represented by :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A closed system with fixed $N$ and $V$ that can exchange only energy (heat) with a thermal reservoir is described by the canonical ensemble."
      },
      {
        "id": "PHY301F_2023-24_Q44",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q44.png",
        "question": "The probability distribution of a system is expressed as : C.exp[(mu N - E)/kT] It is most likely to be :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The probability distribution $P(E, N) \\propto \\exp[-(E - \\mu N)/kT] = \\exp[(\\mu N - E)/kT]$ characterizes the grand canonical ensemble, where both energy and particle number fluctuate."
      },
      {
        "id": "PHY301F_2023-24_Q45",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q45.png",
        "question": "The volume of a perfect gas of N atoms is increased 'e' times (e = 2.718), Keeping energy constant. What is the change in entropy ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For an ideal gas at constant energy (constant temperature), $\\Delta S = N k_B \\ln(V_f/V_i) = N k_B \\ln(e) = N k_B$. In dimensionless entropy units ($\\sigma = S/k_B$, i.e. $k_B = 1$), the change is $\\Delta \\sigma = N$."
      },
      {
        "id": "PHY301F_2023-24_Q46",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q46.png",
        "question": "For two systems in thermal contact if dS_1/dU_1 = dS_2/dU_2 then they have :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the thermodynamic definition of temperature, $\\frac{1}{T} = \\left(\\frac{\\partial S}{\\partial U}\\right)_{V,N}$. Equality of $\\frac{\\partial S_1}{\\partial U_1}$ and $\\frac{\\partial S_2}{\\partial U_2}$ therefore implies $T_1 = T_2$ (thermal equilibrium, same temperature)."
      },
      {
        "id": "PHY301F_2023-24_Q47",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q47.png",
        "question": "A random walker takes one step forward with probability 2/3 and one step backward with probability 1/3. For large number of steps 'n' taken by the walker what is his average displacement ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The expected displacement per step is $(+1)\\frac{2}{3} + (-1)\\frac{1}{3} = +\\frac{1}{3}$ (forward). Over $n$ independent steps, the average displacement is $n(p - q) = \\frac{n}{3}$ forward."
      },
      {
        "id": "PHY301F_2023-24_Q48",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q48.png",
        "question": "In equilibrium state the entropy of a system is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the Second Law of Thermodynamics, an isolated system evolves toward the equilibrium macrostate of maximum entropy."
      },
      {
        "id": "PHY301F_2023-24_Q49",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q49.png",
        "question": "Systems having constant energy (E), volume (V) and number of particles (N), are the part of :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "An ensemble of isolated systems with fixed energy $E$, volume $V$, and particle number $N$ is the microcanonical ensemble."
      },
      {
        "id": "PHY301F_2023-24_Q50",
        "year": "2023-24",
        "course_code": "PHY301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2023-24/Q50.png",
        "question": "The Ergodic hypothesis implies :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The ergodic hypothesis states that over a sufficiently long time, an isolated system visits (explores) all accessible microstates on its constant-energy surface."
      }
    ]
  },
  "PHY301F_2024-25": {
    "id": "PHY301F_2024-25",
    "name": "PHY301F: Classical & Statistical Mechanics (2024-25)",
    "course_code": "PHY301F",
    "course_title": "Classical & Statistical Mechanics",
    "subject": "Physics",
    "year": "2024-25",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/_9Prr8JCEGI?si=SADtdvc745bCGjx5",
        "yt_id": "_9Prr8JCEGI"
      }
    ],
    "questions": [
      {
        "id": "PHY301F_2024-25_Q1",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q01.png",
        "question": "1. 2. The (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Evaluating the fundamental Poisson bracket: $[Q, P]_{q,p} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} - \\frac{\\partial Q}{\\partial p}\\frac{\\partial P}{\\partial q} = \\left(\\frac{p}{p^2+q^2}\\right)(p) - \\left(\\frac{-q}{p^2+q^2}\\right)(q) = \\frac{p^2+q^2}{p^2+q^2} = 1$. Hence the transformation is canonical."
      },
      {
        "id": "PHY301F_2024-25_Q2",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q02.png",
        "question": "1. 2. The (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since $Q = \\ln(\\sin p) - \\ln q$, we have $\\frac{\\partial Q}{\\partial q} = -\\frac{1}{q}$, $\\frac{\\partial Q}{\\partial p} = \\cot p$, $\\frac{\\partial P}{\\partial q} = \\cot p$, and $\\frac{\\partial P}{\\partial p} = -q\\csc^2 p$. Thus $[Q, P]_{q,p} = (-\\frac{1}{q})(-q\\csc^2 p) - \\cot^2 p = \\csc^2 p - \\cot^2 p = 1$, so the transformation is canonical."
      },
      {
        "id": "PHY301F_2024-25_Q3",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q03.png",
        "question": "2. Hamilton's equation of motion is : 3. ¯ Ot (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Hamilton's canonical equations of motion are $\\dot{q}_i = \\frac{\\partial H}{\\partial p_i}$ and $\\dot{p}_i = -\\frac{\\partial H}{\\partial q_i}$, accompanied by $\\frac{\\partial H}{\\partial t} = -\\frac{\\partial L}{\\partial t}$."
      },
      {
        "id": "PHY301F_2024-25_Q4",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q04.png",
        "question": "4. 5. Kinetic energy can be write as ; (D) None of the above Lagrangian of the two",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since the Lagrangian is defined as $L = T - V$, rearranging gives the kinetic energy as $T = L + V$."
      },
      {
        "id": "PHY301F_2024-25_Q5",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q05.png",
        "question": "4. 5. Kinetic energy can be write as ; (D) None of the above Lagrangian of the two",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In center-of-mass ($\\vec{R}$) and relative ($\\vec{r}$) coordinates, the total kinetic energy separates into CM kinetic energy $\\frac{1}{2}(m_1 + m_2)\\dot{R}^2$ plus relative kinetic energy $\\frac{1}{2}\\mu \\dot{r}^2$, so $L = \\frac{1}{2}(m_1 + m_2)\\dot{R}^2 + \\frac{1}{2}\\mu \\dot{r}^2 - V(r, \\dot{r}, \\dots)$."
      },
      {
        "id": "PHY301F_2024-25_Q6",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q06.png",
        "question": "5. 6. (D) None of the above Lagrangian of the two body problem system is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a cyclic (ignorable) coordinate $q_k$, $\\frac{\\partial L}{\\partial q_k} = 0$, so $\\dot{p}_k = 0$ and the conjugate generalized momentum $p_k$ is conserved."
      },
      {
        "id": "PHY301F_2024-25_Q7",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q07.png",
        "question": "(C) (D) 2 2 — V(r, i-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In Hamilton's variational principle, the action integral is defined as $I = \\int_{t_1}^{t_2} L\\,dt$."
      },
      {
        "id": "PHY301F_2024-25_Q8",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q08.png",
        "question": "(B) (D) Conserved Zero None of the above",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Lagrangian function of a mechanical system is defined as the difference between kinetic energy and potential energy: $L = T - V$."
      },
      {
        "id": "PHY301F_2024-25_Q9",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q09.png",
        "question": "8. 9. Lagrangian function is defined as : (D) None of the above The lagrangian equation is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Lagrange's equation of motion for a conservative holonomic system is $\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = 0$."
      },
      {
        "id": "PHY301F_2024-25_Q10",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q10.png",
        "question": "(C) L = T-V (D) None of the above The lagrangian equation is : 9. -2E=o",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Given the forward cylindrical-to-Cartesian relations $x = r\\cos\\phi, y = r\\sin\\phi, z = z$, the inverse transformation is $r = \\sqrt{x^2 + y^2}$, $\\phi = \\tan^{-1}(y/x)$, and $z = z$."
      },
      {
        "id": "PHY301F_2024-25_Q11",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q11.png",
        "question": "tan 1 C) 2 2 None of the above (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In standard physics spherical polar coordinates $(r, \\theta, \\phi)$, the Cartesian coordinates are given by $x = r\\sin\\theta\\cos\\phi$, $y = r\\sin\\theta\\sin\\phi$, and $z = r\\cos\\theta$."
      },
      {
        "id": "PHY301F_2024-25_Q12",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q12.png",
        "question": "11. 12. The transformation equation for spherical coordinate system is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The equation $\\sum_i (\\vec{F}_i^{(a)} - \\dot{\\vec{p}}_i) \\cdot \\delta\\vec{r}_i = 0$ is D'Alembert's principle (equation)."
      },
      {
        "id": "PHY301F_2024-25_Q13",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q13.png",
        "question": "(B) (C) (D) 12. 13.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a system in static equilibrium with workless constraints, $\\sum_i \\vec{F}_i^{(a)} \\cdot \\delta\\vec{r}_i = 0$ is the Principle of Virtual Work."
      },
      {
        "id": "PHY301F_2024-25_Q14",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q14.png",
        "question": "14 15. If a particle of mass m is moving in the x — y plane. Suppose (r, 0) be the plane polar coordinates of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A particle moving unconstrained in the $x-y$ plane has 2 degrees of freedom, so both polar coordinates $(r, \\theta)$ are needed as its generalized coordinates."
      },
      {
        "id": "PHY301F_2024-25_Q15",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q15.png",
        "question": "14 15. If a particle of mass m is moving in the x — y plane. Suppose (r, 0) be the plane polar coordinates of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In a rigid body, the distance between every pair of constituent particles $i$ and $j$ is fixed at a constant $c_{ij}$, giving the holonomic equality constraint $(\\vec{r}_i - \\vec{r}_j)^2 - c_{ij}^2 = 0$."
      },
      {
        "id": "PHY301F_2024-25_Q16",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q16.png",
        "question": "16:50 12. 13. | 499 The equation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By definition, the rigidity constraint keeps all pairwise inter-particle distances $r_{ij}$ constant (unchanged) during motion."
      },
      {
        "id": "PHY301F_2024-25_Q17",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q17.png",
        "question": "(B) (D) 1499 unchanged Keep the distances rij",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A canonical ensemble describes a closed system (fixed $N, V$) maintained in thermal equilibrium with a heat reservoir at constant temperature $T$."
      },
      {
        "id": "PHY301F_2024-25_Q18",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q18.png",
        "question": "17. 18. Canonical ensemble is related to : (A) Thc size of the system (B) The freedom of the system",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Liouville's theorem states that the total time derivative of the phase-space density vanishes: $\\frac{d\\rho}{dt} = \\frac{\\partial \\rho}{\\partial t} + [\\rho, H] = 0$."
      },
      {
        "id": "PHY301F_2024-25_Q19",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q19.png",
        "question": "18. (D) Thermal equilibrium of the system If p represents the density of phase space. Which of the",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Liouville's theorem follows directly from Hamilton's equations of motion and therefore holds for all Hamiltonian ensembles (microcanonical, canonical, and grand canonical)."
      },
      {
        "id": "PHY301F_2024-25_Q20",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q20.png",
        "question": "20. 21. The dimension of phase space of ten rigid diatomic molecules is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Each rigid diatomic molecule in 3D has $f = 5$ degrees of freedom (3 translational + 2 rotational). Ten molecules have $F = 10 \\times 5 = 50$ degrees of freedom, so the phase space has dimension $2F = 100$."
      },
      {
        "id": "PHY301F_2024-25_Q21",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q21.png",
        "question": "20. 21. The dimension of phase space of ten rigid diatomic molecules is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A particle constrained to a circle of fixed radius has $f = 1$ degree of freedom (the angle $\\theta$), so its phase space $(\\theta, p_\\theta)$ has dimension $2f = 2$."
      },
      {
        "id": "PHY301F_2024-25_Q22",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q22.png",
        "question": "(B) (C) (D) 22=0 Liouville's",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Kepler's Second Law states that the areal velocity $\\frac{dA}{dt} = \\frac{1}{2}r^2\\frac{d\\theta}{dt} = \\frac{L}{2m}$ is constant."
      },
      {
        "id": "PHY301F_2024-25_Q23",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q23.png",
        "question": "(B) (C) (D) 3 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By Kepler's Third Law, $T^2 \\propto a^3$, so the orbital period $T$ is proportional to $a^{3/2}$."
      },
      {
        "id": "PHY301F_2024-25_Q24",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q24.png",
        "question": "23. A planet moves around the sun in an elliptical orbit with semi major axis a and time period T, T is proportional to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In an inverse-square central force field, eccentricity $e = \\sqrt{1 + \\frac{2EL^2}{mk^2}}$. When total energy $E > 0$, $e > 1$, so the trajectory is hyperbolic."
      },
      {
        "id": "PHY301F_2024-25_Q25",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q25.png",
        "question": "3/2 24. A particle is moving in an 24. 25. (C) a3/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Viscous force is velocity-dependent and dissipative, converting mechanical energy into heat, so it is non-conservative. Electrostatic, gravitational, and inter-atomic forces are conservative."
      },
      {
        "id": "PHY301F_2024-25_Q26",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q26.png",
        "question": "(B) (C) (D) Elliptical Parabolic",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Let $u = 1/r$, so $u = a^{-1}(\\cos 2\\theta)^{-1/2}$. Differentiating gives $u' = u\\tan 2\\theta$ and $u'' = 3u\\sec^2 2\\theta - u$, hence $u'' + u = 3u\\sec^2 2\\theta = 3a^4 u^5$. By Binet's equation, $f(r) = -\\frac{L^2}{m} u^2(u'' + u) = -\\frac{3L^2 a^4}{m} u^7 \\propto \\frac{1}{r^7}$."
      },
      {
        "id": "PHY301F_2024-25_Q27",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q27.png",
        "question": "A particle describes a curve 26. given by a2 cos 20, the force of law is : (B) fog",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The reduced mass $\\mu$ of a two-body system is defined by $\\frac{1}{\\mu} = \\frac{1}{m_1} + \\frac{1}{m_2}$."
      },
      {
        "id": "PHY301F_2024-25_Q28",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q28.png",
        "question": "(C) (D) 1 r' i 27.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The position of a particle constrained to move on a fixed circle is completely specified by a single angular coordinate $\\theta$, so it has $1$ degree of freedom."
      },
      {
        "id": "PHY301F_2024-25_Q29",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q29.png",
        "question": "29. 30. Hamilton Jacobi equation is : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Hamilton-Jacobi equation for the generating function (Hamilton's principal function, denoted here by $F$) is $H\\left(q_1, \\dots, q_n, \\frac{\\partial F}{\\partial q_1}, \\dots, \\frac{\\partial F}{\\partial q_n}; t\\right) + \\frac{\\partial F}{\\partial t} = 0$."
      },
      {
        "id": "PHY301F_2024-25_Q30",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q30.png",
        "question": "29. 30. Hamilton Jacobi equation is : (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "The equation of motion of a dynamical variable $f(q, p, t)$ in Poisson bracket form is $\\frac{df}{dt} = [f, H]_{q,p} + \\frac{\\partial f}{\\partial t}$, not $= 0$ (which is the special condition for a constant of motion). Moreover, options A and B both print $= 0$ and are mathematically identical since Poisson brackets are canonically invariant."
      },
      {
        "id": "PHY301F_2024-25_Q31",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q31.png",
        "question": "(D) H (qlqz Oqa öq2 Dqn (D) H (qlC12 ... qn ' aqt '",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the continuous Maxwell-Boltzmann speed distribution $dN = n f(v)\\,dv$, the probability of having any single exact point value $v = v_p$ (interval width $dv = 0$) is zero."
      },
      {
        "id": "PHY301F_2024-25_Q32",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q32.png",
        "question": "(C) [f, H]q.p - O Of (D) 31. 1499",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "$v_{\\text{rms}} = \\sqrt{\\frac{1^2 + 2^2 + 3^2 + 4^2}{4}} = \\sqrt{\\frac{1 + 4 + 9 + 16}{4}} = \\sqrt{\\frac{30}{4}} = \\frac{\\sqrt{30}}{2}\\text{ cm/sec}$."
      },
      {
        "id": "PHY301F_2024-25_Q33",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q33.png",
        "question": "32. 33. (D) 499 E = hv",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "According to Planck's quantum hypothesis, the average thermal energy of a harmonic oscillator of frequency $\\nu$ at temperature $T$ is $\\langle E \\rangle = \\frac{h\\nu}{e^{h\\nu/kT} - 1}$."
      },
      {
        "id": "PHY301F_2024-25_Q34",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q34.png",
        "question": "(A) (B) (C) 33. E = hv",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Classical Maxwell-Boltzmann statistics applies to identical and distinguishable particles; distinguishability is the key property separating M-B statistics from quantum B-E and F-D statistics."
      },
      {
        "id": "PHY301F_2024-25_Q35",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q35.png",
        "question": "E = hv E = nhv E = nhv E = mc 34.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Pauli's exclusion principle restricts each quantum state to at most one fermion and is a foundational postulate of Fermi-Dirac (F.D.) statistics."
      },
      {
        "id": "PHY301F_2024-25_Q36",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q36.png",
        "question": "35. 'sungutshable (C) Distinguishable (D) Photons exclusion principle",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Using Maxwell's thermodynamic relations, the ratio of adiabatic bulk modulus $E_S = -V(\\partial P/\\partial V)_S$ to isothermal bulk modulus $E_T = -V(\\partial P/\\partial V)_T$ equals $\\frac{C_P}{C_V} = \\gamma$."
      },
      {
        "id": "PHY301F_2024-25_Q37",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q37.png",
        "question": "499 36. 37. PHY 3C1 From Maxwell thermodynamical",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The four standard thermodynamic potentials are internal energy ($U$), Helmholtz free energy ($F$), enthalpy ($H$), and Gibbs free energy ($G$)."
      },
      {
        "id": "PHY301F_2024-25_Q38",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q38.png",
        "question": "37. 38. Four thermodynamic potential (A) Pressure, Volume,",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Gibbs free energy (Gibbs potential) is defined as $G = H - TS = U + PV - TS$."
      },
      {
        "id": "PHY301F_2024-25_Q39",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q39.png",
        "question": "enthalpy and Gibbs function (D) None of these 38. The Gibb's potential is defined 38.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Gibbs' phase rule $F = C - P + 2$, for a single-component (pure) substance ($C = 1$), $F = 3 - P \\ge 0 \\implies P \\le 3$ (at most 3 phases can coexist in equilibrium, at the triple point)."
      },
      {
        "id": "PHY301F_2024-25_Q40",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q40.png",
        "question": "1499 PHY 301 39. 40. 39.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In a microcanonical ensemble, all accessible microstates within $[E, E + \\Delta E]$ have equal constant phase-space density $\\rho$, and the density outside this energy shell is strictly zero."
      },
      {
        "id": "PHY301F_2024-25_Q41",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q41.png",
        "question": "(A) (B) (D) 3 4",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A canonical ensemble holds $N$, $V$, and $T$ fixed while energy $E$ fluctuates. Since $N$ and $V$ are constant, the density ($N/V$) and temperature ($T$) are constant."
      },
      {
        "id": "PHY301F_2024-25_Q42",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q42.png",
        "question": "42. 43. The ensemble average of a physical quantity is equal to its time average. This is true for :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the ergodic hypothesis in equilibrium statistical mechanics, the ensemble average of a physical observable equals its long-time average in microcanonical, canonical, and grand canonical ensembles."
      },
      {
        "id": "PHY301F_2024-25_Q43",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q43.png",
        "question": "42. 43. The ensemble average of a physical quantity is equal to its time average. This is true for :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since $v_p = \\sqrt{\\frac{2kT}{m}}$ and $v_{\\text{av}} = \\sqrt{\\frac{8kT}{\\pi m}}$, their ratio is $\\frac{v_p}{v_{\\text{av}}} = \\sqrt{\\frac{2\\pi}{8}} = \\frac{\\sqrt{\\pi}}{2}$."
      },
      {
        "id": "PHY301F_2024-25_Q44",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q44.png",
        "question": "(B) (C) (D) Cannonical ensembles Grand",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a Maxwell-Boltzmann gas, $v_{\\text{m.p.}} : v_{\\text{av}} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} \\approx 1.414 : 1.596 : 1.732$, so $v_{\\text{rms}}$ is the largest."
      },
      {
        "id": "PHY301F_2024-25_Q45",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q45.png",
        "question": "45. to Boltzmann According canonical distribution law : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Under the Boltzmann distribution $n_i \\propto e^{-E_i/kT}$, the occupation number per phase cell decreases exponentially with increasing energy, so low-energy cells contain more particles than high-energy cells."
      },
      {
        "id": "PHY301F_2024-25_Q46",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q46.png",
        "question": "45. to Boltzmann According canonical distribution law : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since entropy $S = k_B \\ln W$ is maximized in thermodynamic equilibrium, the thermodynamic probability $W$ is maximum at equilibrium."
      },
      {
        "id": "PHY301F_2024-25_Q47",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q47.png",
        "question": "zero greater than energy (D) Zero energy are zero",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $N = 5$ particles distributed between $2$ phase cells, the distinct macrostates $(n_1, n_2)$ are $(5,0), (4,1), (3,2), (2,3), (1,4), (0,5)$, giving $N + 1 = 6$ macrostates."
      },
      {
        "id": "PHY301F_2024-25_Q48",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q48.png",
        "question": "48. 49. 50. Partition function is : (A) Z = e-ßEi/",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The canonical partition function is defined as the sum over states $Z = \\sum_i e^{-\\beta E_i}$, where $\\beta = 1/(k_B T)$."
      },
      {
        "id": "PHY301F_2024-25_Q49",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q49.png",
        "question": "48. 49. 50. Partition function is : (A) Z = e-ßEiZ",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Helmholtz free energy is defined as $F = U - TS$."
      },
      {
        "id": "PHY301F_2024-25_Q50",
        "year": "2024-25",
        "course_code": "PHY301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2024-25/Q50.png",
        "question": "48. 49. 50. Partition function is : (A) Z = e-ßEiZ",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the Clausius-Clapeyron relation, the boiling point of water decreases as ambient pressure decreases. Mount Everest has the highest altitude and lowest atmospheric pressure, so water boils at the lowest temperature and rice takes the longest time to cook."
      }
    ]
  },
  "PHY301F_2025-26": {
    "id": "PHY301F_2025-26",
    "name": "PHY301F: Classical & Statistical Mechanics (2025-26)",
    "course_code": "PHY301F",
    "course_title": "Classical & Statistical Mechanics",
    "subject": "Physics",
    "year": "2025-26",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/8UwrLbAMHtI?si=VwjWBf-JlF_J5Z0J",
        "yt_id": "8UwrLbAMHtI"
      }
    ],
    "questions": [
      {
        "id": "PHY301F_2025-26_Q1",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q01.png",
        "question": "12. Thc Hamiltonian (H) is dcfincd 1.3. as : (B) Thc cftQ•cttvc potential •s",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a 1D simple harmonic oscillator, the total energy $E = \\frac{p^2}{2m} + \\frac{1}{2}kx^2$ is constant, which can be written as $\\frac{x^2}{2E/k} + \\frac{p^2}{2mE} = 1$. This is the equation of an ellipse (or a circle in rescaled coordinates) in the $(x, p)$ phase space."
      },
      {
        "id": "PHY301F_2025-26_Q2",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q02.png",
        "question": "(A) (B) (C) (D) mi- and mr2Ö",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $\\frac{dH}{dt} = -\\frac{\\partial L}{\\partial t}$, if the Lagrangian $L$ does not depend explicitly on time ($\\frac{\\partial L}{\\partial t} = 0$), then $\\frac{dH}{dt} = 0$, so the Hamiltonian $H$ is a constant of motion."
      },
      {
        "id": "PHY301F_2025-26_Q3",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q03.png",
        "question": "2. 3. If the Lagrangian does not' depends on time explicitly, then : is",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A coordinate $q_\\alpha$ that does not appear explicitly in the Lagrangian ($\\frac{\\partial L}{\\partial q_\\alpha} = 0$) is called a cyclic (ignorable) coordinate. By Lagrange's equation, $\\dot{p}_\\alpha = \\frac{\\partial L}{\\partial q_\\alpha} = 0$, so its conjugate generalized momentum $p_\\alpha$ is conserved. Thus both (A) and (C) are correct."
      },
      {
        "id": "PHY301F_2025-26_Q4",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q04.png",
        "question": "961 1 . r 0 11 4. PHY 301 The Lagrangian of a particle of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The generalized momenta are $p_r = \\frac{\\partial L}{\\partial \\dot{r}} = m\\dot{r}$ and $p_\\theta = \\frac{\\partial L}{\\partial \\dot{\\theta}} = mr^2\\dot{\\theta}$."
      },
      {
        "id": "PHY301F_2025-26_Q5",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q05.png",
        "question": "4. $5. The Lagrangian of a particle of mass m is moving in a plane under the influence of a central",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "As printed in both English and Hindi, $L = 2x^2 + 3y^2 - 4xy$ has no velocity terms ($\\dot{x}, \\dot{y}$), giving $p_x = p_y = 0$ and $H = -L = -2x^2 - 3y^2 + 4xy$, which matches none of the options. The intended Lagrangian was $L = 2\\dot{x}^2 + 3\\dot{y}^2 - 4xy$, for which $p_x = 4\\dot{x}$, $p_y = 6\\dot{y}$, and $H = \\frac{p_x^2}{8} + \\frac{p_y^2}{12} + 4xy$ (option C)."
      },
      {
        "id": "PHY301F_2025-26_Q6",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q06.png",
        "question": "6. 9611 8 Px+Py + 4xy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By Bertrand's theorem, the only central potentials for which all bound orbits are closed are the isotropic harmonic oscillator ($V \\propto r^2$, corresponding to $n + 1 = 2 \\implies n = 1$) and the inverse-square Kepler potential ($V \\propto -r^{-1}$, corresponding to $n + 1 = -1 \\implies n = -2$)."
      },
      {
        "id": "PHY301F_2025-26_Q7",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q07.png",
        "question": "7. S. In Hamiltonian tucchanics, the action (s) is expressed as : 7.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Using the Legendre transformation $L = \\sum_i p_i \\dot{q}_i - H$, Hamilton's action $S = \\int L\\,dt$ is written in Hamiltonian (phase-space) form as $S = \\int (p_i\\,dq_i - H\\,dt)$."
      },
      {
        "id": "PHY301F_2025-26_Q8",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q08.png",
        "question": "9. Two bodies of mass m and 3m are connected by a spring of spring constant k. The angular frequency of oscillation is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Differentiating $L$ with respect to the velocity components gives $p_x = \\frac{\\partial L}{\\partial v_x} = mv_x - 2y$ and $p_y = \\frac{\\partial L}{\\partial v_y} = mv_y + 2x$, which matches option (C)."
      },
      {
        "id": "PHY301F_2025-26_Q9",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q09.png",
        "question": "9. Two bodies of mass m and 3m are connected by a spring of spring constant k. The angular frequency of oscillation is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The reduced mass of the two-body system is $\\mu = \\frac{m(3m)}{m + 3m} = \\frac{3m}{4}$. The angular frequency of relative oscillation is $\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{4k}{3m}}$."
      },
      {
        "id": "PHY301F_2025-26_Q10",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q10.png",
        "question": "9. IO. Two bodies of mass m and 3m are connected by a spring of spring constant k. The angular",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "From $y = 2x^2$, we have $\\dot{y} = 4x\\dot{x}$. Thus $T = \\frac{1}{2}m(\\dot{x}^2 + \\dot{y}^2) = \\frac{1}{2}m(1 + 16x^2)\\dot{x}^2$ and $V = mgy = 2mgx^2$, giving $L = T - V = \\frac{1}{2}m(1 + 16x^2)\\dot{x}^2 - 2mgx^2$."
      },
      {
        "id": "PHY301F_2025-26_Q11",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q11.png",
        "question": "IO. 11. A particle of mass m slides under the gravity without friction along the parabolic path y = 2x2.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "At a radial turning point, the total energy equals the effective potential ($E = V_{\\text{eff}}(r)$), so the radial kinetic energy $\\frac{1}{2}m\\dot{r}^2 = 0$, meaning the radial velocity $\\dot{r} = 0$."
      },
      {
        "id": "PHY301F_2025-26_Q12",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q12.png",
        "question": "12. Thc Hamiltonian (H) is dcfincd 1.3. as : (B) Thc cftQ•ctlvc potential •s",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The general definition of the Hamiltonian via the Legendre transform of the Lagrangian $L$ is $H = \\sum_i p_i \\dot{q}_i - L$. (It equals $T + V$ only under scleronomic, velocity-independent potential conditions.)"
      },
      {
        "id": "PHY301F_2025-26_Q13",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q13.png",
        "question": "12. Thc Hamiltonian (H) is dcfincd 1.3. as : (B) Thc cftQ•cttvc potential •s",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In a central force field, the total energy is $E = \\frac{1}{2}m\\dot{r}^2 + \\frac{L^2}{2mr^2} + V(r)$, so the effective potential for the equivalent 1D radial motion is $V_{\\text{eff}}(r) = V(r) + \\frac{L^2}{2mr^2}$."
      },
      {
        "id": "PHY301F_2025-26_Q14",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q14.png",
        "question": "11 Thc potential IS Verr = V(r) + 2mr2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For an attractive central potential vanishing at infinity (such as the Kepler/Coulomb potential $V(r) = -k/r$), bound orbits (circular or elliptical) have total energy $E < 0$ (negative)."
      },
      {
        "id": "PHY301F_2025-26_Q15",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q15.png",
        "question": "14. 15. In central force motion, the total energy ofa bound orbit must be : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a repulsive inverse-square force $F(r) = +k/r^2$ ($k > 0$), the potential $V(r) = +k/r > 0$, so the total energy $E > 0$ and eccentricity $e = \\sqrt{1 + \\frac{2EL^2}{mk^2}} > 1$, yielding a hyperbolic orbit."
      },
      {
        "id": "PHY301F_2025-26_Q16",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q16.png",
        "question": "16. 17. Which of the following represent the distribution of classical particle is ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Classical distinguishable particles obey Maxwell-Boltzmann statistics, whose thermodynamic probability is $G = n! \\prod_i \\frac{g_i^{n_i}}{n_i!}$. Option (A) is Bose-Einstein, and (C) and (D) are equivalent forms of Fermi-Dirac statistics."
      },
      {
        "id": "PHY301F_2025-26_Q17",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q17.png",
        "question": "16. 17. Which of the following represent the distribution of classical particle is ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the canonical ensemble, the Helmholtz free energy $F$ is related to the partition function $Z$ by $F = -k_B T \\ln Z$ (written with capital $K$ for $k_B$)."
      },
      {
        "id": "PHY301F_2025-26_Q18",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q18.png",
        "question": "18. 9611 (C) F = -KT2 In Z (D) KT2 In Z According to principle of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the equipartition theorem, each quadratic degree of freedom in thermal equilibrium at temperature $T$ contributes an average energy of $\\frac{1}{2} k_B T$."
      },
      {
        "id": "PHY301F_2025-26_Q19",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q19.png",
        "question": "19. 20. 21. For monoatomic ideal gas average energy is given by :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A monoatomic ideal gas molecule has 3 translational degrees of freedom, so by equipartition its average energy is $3 \\times \\frac{1}{2} k_B T = \\frac{3}{2} k_B T$."
      },
      {
        "id": "PHY301F_2025-26_Q20",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q20.png",
        "question": "19. 2 20. 21. For monoatomic ideal gas",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For a non-relativistic free particle ($E = p^2 / 2m$) in $d$ dimensions, the density of states scales as $\\rho(E) \\propto E^{d/2 - 1}$. In $d = 2$ dimensions, $\\rho(E) \\propto E^0 = \\text{constant}$."
      },
      {
        "id": "PHY301F_2025-26_Q21",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q21.png",
        "question": "20. 21. 22. In 2D space, density of states depends on energy as following :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "At $T = 0\\text{ K}$, the average energy per free electron in a 3D Fermi gas is $\\bar{E} = \\frac{3}{5} E_F$, so the mean (total) energy of $n$ free electrons (or energy density for number density $n$) is $\\frac{3}{5} n E_F$."
      },
      {
        "id": "PHY301F_2025-26_Q22",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q22.png",
        "question": "(B) (C) (D) pocE p = constant",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using $E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}$ with $n = 18.1 \\times 10^{28}\\text{ m}^{-3}$, $(3\\pi^2 n)^{2/3} \\approx 3.062 \\times 10^{20}\\text{ m}^{-2}$, giving $E_F \\approx 6.104 \\times 10^{-39} \\times 3.062 \\times 10^{20}\\text{ J} \\approx 1.869 \\times 10^{-18}\\text{ J} \\approx 11.7\\text{ eV}$."
      },
      {
        "id": "PHY301F_2025-26_Q23",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q23.png",
        "question": "(A) (B) (C) (D) 9611",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Fermions obey the Pauli exclusion principle, so at most $1$ particle can occupy any single completely specified quantum state."
      },
      {
        "id": "PHY301F_2025-26_Q24",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q24.png",
        "question": "23. 24. Fcrmi-Dirac According to",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Photons have integer spin ($s = 1$) and are bosons, obeying Bose-Einstein statistics. Electrons, neutrons, and protons are spin-$1/2$ fermions obeying Fermi-Dirac statistics."
      },
      {
        "id": "PHY301F_2025-26_Q25",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q25.png",
        "question": "24. 26. (D) None of these Which of the following particles follow Bose-Einstein (B.E.)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "By Boltzmann's entropy formula, $S = k_B \\ln w = (1.3806 \\times 10^{-23}\\text{ J/K}) \\times \\ln(10^{23}) = 1.3806 \\times 10^{-23} \\times 52.96 \\approx 7.31 \\times 10^{-22}\\text{ J/K}$. All four printed options omit the factor $10^{-22}$ (off by 22 orders of magnitude), and there is no 'None of these' option."
      },
      {
        "id": "PHY301F_2025-26_Q26",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q26.png",
        "question": "(C) Photon (D) Proton For a system having w = 1023 microstates, the entropy wili be - 25.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "By the third law of thermodynamics (Nernst-Planck theorem), a perfect crystal has a unique ground-state microstate ($W = 1$) at $T = 0\\text{ K}$, so its entropy $S = k_B \\ln 1 = 0$."
      },
      {
        "id": "PHY301F_2025-26_Q27",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q27.png",
        "question": "27. 28. The most probable distribution is one, which : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The most probable macrostate corresponds to the maximum number of accessible microstates $W_{\\max}$, which by Boltzmann's relation $S = k_B \\ln W$ corresponds to maximum entropy."
      },
      {
        "id": "PHY301F_2025-26_Q28",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q28.png",
        "question": "27. 28. The most probable distribution is one, which : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A single particle in 3D space has $3$ coordinates subject to $1$ holonomic surface constraint ($x^2 + y^2 + z^2 = R^2$), leaving $3 - 1 = 2$ degrees of freedom (e.g., polar and azimuthal angles $\\theta, \\phi$)."
      },
      {
        "id": "PHY301F_2025-26_Q29",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q29.png",
        "question": "28. 29. microstate A particle is constrained to move along the inner surface of a fixed",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Hamilton's canonical equations of motion are $\\dot{q}_\\alpha = \\frac{dq_\\alpha}{dt} = \\frac{\\partial H}{\\partial p_\\alpha}$ and $\\dot{p}_\\alpha = \\frac{dp_\\alpha}{dt} = -\\frac{\\partial H}{\\partial q_\\alpha}$ (equivalently $-\\frac{dp_\\alpha}{dt} = \\frac{\\partial H}{\\partial q_\\alpha}$)."
      },
      {
        "id": "PHY301F_2025-26_Q30",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q30.png",
        "question": "30. 31. Which of the following Kcplcr's is/arc law of planetary tnotion.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Kepler's second law (law of equal areas) states that the areal velocity $\\frac{dA}{dt} = \\frac{L}{2m}$ is constant, which is a direct consequence of the conservation of angular momentum $L$ in a central force field."
      },
      {
        "id": "PHY301F_2025-26_Q31",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q31.png",
        "question": "30. 31. Which of the following Kcplcr's is/arc law of planetary tnotion.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a 1D harmonic oscillator with constant energy $E = \\frac{p^2}{2m} + \\frac{1}{2}kx^2$, the phase space trajectory in the $(x, p)$ plane is an ellipse."
      },
      {
        "id": "PHY301F_2025-26_Q32",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q32.png",
        "question": "32. Oscillator is - (A) Spherical (B) Elliptical (C) Linear",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Bosons are indistinguishable integer-spin particles with symmetric wave functions that do not obey the Pauli exclusion principle—any number of bosons can occupy the same quantum state. Statement (D) describes fermions, so it is incorrect for bosons."
      },
      {
        "id": "PHY301F_2025-26_Q33",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q33.png",
        "question": "9611 33. 34. PHY 301 Phase space is a -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Phase space is the combined $2f$-dimensional space spanned by all generalized position coordinates $q_i$ and their conjugate generalized momenta $p_i$ (position-momentum space)."
      },
      {
        "id": "PHY301F_2025-26_Q34",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q34.png",
        "question": "33. 34. 35. Phase space is a - (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In 6D phase space, $d\\tau = dV \\cdot 4\\pi p^2\\,dp$. With $p = (2mE)^{1/2}$ and $dp = \\frac{1}{2}(2m)^{1/2} E^{-1/2}\\,dE$, we get $d\\tau = 2\\pi (2m)^{3/2} E^{1/2}\\,dE\\,dV$, matching the exponents in option (B)."
      },
      {
        "id": "PHY301F_2025-26_Q35",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q35.png",
        "question": "34. 35. 1 None o The volume element of phase",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Each of the $N$ particles in 3D space has $3$ position coordinates and $3$ momentum components, so the total phase space ($\\Gamma$-space) has dimension $2 \\times 3N = 6N$."
      },
      {
        "id": "PHY301F_2025-26_Q36",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q36.png",
        "question": "35. 36. For a system of N-particles moving in 3D space, the total phase has dimension equal to -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a particle in 3D space (6D phase space), the uncertainty relation $\\Delta x\\,\\Delta p_x \\sim h$ in each of the three spatial directions gives an elementary phase-space cell volume of $h^3$ per quantum state."
      },
      {
        "id": "PHY301F_2025-26_Q37",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q37.png",
        "question": "37. 38. 39. If two fermi particles are distributed in 3 different energy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For $n = 2$ indistinguishable fermions placed in $g = 3$ non-degenerate levels (at most 1 particle per level), the number of microstates is $\\binom{3}{2} = \\frac{3!}{2!\\,1!} = 3$."
      },
      {
        "id": "PHY301F_2025-26_Q38",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q38.png",
        "question": "37. 38. 39. If two fermi particles are distributed in 3 different energy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A micro-canonical ensemble represents isolated systems with fixed total energy $E$, volume $V$, and particle number $N$."
      },
      {
        "id": "PHY301F_2025-26_Q39",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q39.png",
        "question": "38. 39. 1 The Ensemble in which energy remains constant, is known as :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A grand canonical ensemble consists of open systems in thermal and diffusive contact with a reservoir, keeping temperature $T$, volume $V$, and chemical potential $\\mu$ constant."
      },
      {
        "id": "PHY301F_2025-26_Q40",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q40.png",
        "question": "39. 40. (D) None of these In a Grand canonical which parameter",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In a canonical ensemble, the phase-space probability density is proportional to the Boltzmann factor, $\\rho(E) = \\frac{1}{Z} e^{-\\beta E} \\propto e^{-\\beta E}$ (written in standard textbook shorthand as $e^{-\\beta E}$)."
      },
      {
        "id": "PHY301F_2025-26_Q41",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q41.png",
        "question": "41. 42. Liouville's According to",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Liouville's theorem states that phase-space flow under Hamiltonian dynamics is incompressible, so the volume of any region in phase space remains constant in time."
      },
      {
        "id": "PHY301F_2025-26_Q42",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q42.png",
        "question": "41. 42. Liouville's According to",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Boltzmann's entropy formula relates entropy $S$ and thermodynamic probability $W$ as $S = k_B \\ln W$ (written with capital $K$ for $k_B$)."
      },
      {
        "id": "PHY301F_2025-26_Q43",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q43.png",
        "question": "(B) (C) (D) Increases with time Remains constant with",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The Fermi-Dirac distribution gives the mean occupation number $n_i = \\frac{g_i}{e^{\\alpha + \\beta E_i} + 1}$, with $+1$ in the denominator."
      },
      {
        "id": "PHY301F_2025-26_Q44",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q44.png",
        "question": "ect+ßEi+1 44. 9611 ect+ßEi+1 The homogeneity of time leads",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By Noether's theorem, invariance of the Lagrangian under time translations (homogeneity of time) implies conservation of total energy."
      },
      {
        "id": "PHY301F_2025-26_Q45",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q45.png",
        "question": "45. 46. Kinetic Energy can be written as : 45. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since the Lagrangian is defined as $L = T - V$, rearranging gives the kinetic energy $T = L + V$."
      },
      {
        "id": "PHY301F_2025-26_Q46",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q46.png",
        "question": "45. 46. Kinetic Energy can be written as : 45. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A free rigid body in 3D space has $3$ translational degrees of freedom (center of mass position) and $3$ rotational degrees of freedom (three Euler angles), totaling $6$."
      },
      {
        "id": "PHY301F_2025-26_Q47",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q47.png",
        "question": "46. 47. (D) None of these A rigid body moving freely in space has degrees of freedom :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Kepler's third law of planetary motion, $T^2 \\propto a^3$, i.e., the square of the orbital period is proportional to the cube of the semi-major axis."
      },
      {
        "id": "PHY301F_2025-26_Q48",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q48.png",
        "question": "(D) 9611 None of these PHY 301 48.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For an inverse-square central force $F(r) = -k/r^2$, the orbital eccentricity is $e = \\sqrt{1 + \\frac{2EL^2}{mk^2}}$, which is a function of both the total energy $E$ and the angular momentum $L$."
      },
      {
        "id": "PHY301F_2025-26_Q49",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q49.png",
        "question": "48. 49. A particle is moving on elliptical path under inverse square law force of the form F(r) =",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "A central force exerts zero torque about the force center ($\\vec{\\tau} = \\vec{r} \\times \\vec{F} = 0$), so angular momentum $\\vec{L}$ is conserved and the motion is confined to the fixed plane perpendicular to $\\vec{L}$. Thus both (A) and (C) are correct."
      },
      {
        "id": "PHY301F_2025-26_Q50",
        "year": "2025-26",
        "course_code": "PHY301F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY301F/2025-26/Q50.png",
        "question": "49. 50. 1 (D) Both (A) and (C) A particle is moving under a",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The reduced mass is $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{m_2}{1 + m_2/m_1}$. When $m_1 \\gg m_2$, $m_2/m_1 \\ll 1$, so $\\mu \\approx m_2$."
      }
    ]
  },
  "PHY302F_2023-24": {
    "id": "PHY302F_2023-24",
    "name": "PHY302F: Quantum Mechanics & Spectroscopy (2023-24)",
    "course_code": "PHY302F",
    "course_title": "Quantum Mechanics & Spectroscopy",
    "subject": "Physics",
    "year": "2023-24",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/NkKJqyDoyyI?si=SqhArrjuLzvfMMMQ",
        "yt_id": "NkKJqyDoyyI"
      }
    ],
    "questions": [
      {
        "id": "PHY302F_2023-24_Q1",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q01.png",
        "question": "1. 2. The Energy of the particle inside a box is proportional to BaImer series in the spectrum of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a particle in a 1D infinite potential well (box) of length $L$, the quantized energy levels are $E_n = \\frac{n^2 h^2}{8mL^2}$, which is proportional to $n^2$."
      },
      {
        "id": "PHY302F_2023-24_Q2",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q02.png",
        "question": "1. 2. The Energy of the particle inside a box is proportional to BaImer series in the spectrum of",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Balmer series of atomic hydrogen corresponds to transitions ending at $n = 2$, whose prominent lines ($H_\\alpha, H_\\beta, H_\\gamma, H_\\delta$) lie in the visible region of the electromagnetic spectrum."
      },
      {
        "id": "PHY302F_2023-24_Q3",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q03.png",
        "question": "2. 3. Balmer series in the spectrum of hydrogen atom lies in- (A) Ultraviolet region",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Heisenberg's uncertainty principle is a fundamental consequence of wave-particle duality (dual nature of matter), rather than limitations of measuring instruments or particle size."
      },
      {
        "id": "PHY302F_2023-24_Q4",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q04.png",
        "question": "3. 4. (D) None of these Uncertainty principle states that the error in measurement is due to-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "While de Broglie proposed matter waves theoretically in 1924, they were first experimentally confirmed via electron diffraction from a nickel crystal by Davisson and Germer in 1927."
      },
      {
        "id": "PHY302F_2023-24_Q5",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q05.png",
        "question": "5. 6. The group velocity of matter waves is- 5.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a matter wave packet, the group velocity is $v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = v$, which is equal to the classical velocity of the particle."
      },
      {
        "id": "PHY302F_2023-24_Q6",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q06.png",
        "question": "5. 6. The group velocity of matter waves is- 5.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Matter waves (de Broglie probability waves) are neither elastic, electromagnetic, nor transverse waves; like all waves, they exhibit diffraction (as confirmed by the Davisson-Germer experiment)."
      },
      {
        "id": "PHY302F_2023-24_Q7",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q07.png",
        "question": "(B) (C) (D) velocity Equal to particle velocity",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A fundamental theorem of Hermitian (self-adjoint) operators states that eigenfunctions corresponding to distinct (unequal) eigenvalues are mutually orthogonal."
      },
      {
        "id": "PHY302F_2023-24_Q8",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q08.png",
        "question": "7. 8. IOW 1 action (D) Transverse waves Any two eigen functions",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Every eigenvalue of a Hermitian (self-adjoint) operator is strictly real, which is why physical observables are represented by Hermitian operators."
      },
      {
        "id": "PHY302F_2023-24_Q9",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q09.png",
        "question": "9. IO. Schrodinger equation becomes an Eigen value equation for- independent",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "When the Hamiltonian $\\hat{H}$ does not depend explicitly on time, separation of variables yields the time-independent Schrödinger equation $\\hat{H}\\psi = E\\psi$, which is an eigenvalue equation for energy $E$."
      },
      {
        "id": "PHY302F_2023-24_Q10",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q10.png",
        "question": "Schrodinger equation becomes an Eigen value equation for- (A) Time independent Hamiltonian",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In an X-ray tube, the maximum energy (and penetrating power/hardness) of emitted X-rays is determined by the accelerating voltage $V$ via $E_{\\max} = h\\nu_{\\max} = eV$, whereas filament/heater current controls intensity."
      },
      {
        "id": "PHY302F_2023-24_Q11",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q11.png",
        "question": "(B) (C) (D) Hamiltonian Time",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The spin quantum number ($m_s = \\pm 1/2$) specifies the two possible orientations (directions) of the electron's intrinsic spin angular momentum along a quantization axis."
      },
      {
        "id": "PHY302F_2023-24_Q12",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q12.png",
        "question": "(B) (C) (D) EINI Heater current",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The spin-orbit doublet splitting in alkali spectra scales as $\\Delta \\bar{\\nu} \\propto \\frac{Z_{\\text{eff}}^4}{n^{*3} l(l+1)}$. Thus it decreases as the principal quantum number $n$ increases (while it increases with $Z$ or decreasing $l$)."
      },
      {
        "id": "PHY302F_2023-24_Q13",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q13.png",
        "question": "13. 14. Tunnel effect can be explained on the basis of- (A) Schrodinger's Equation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Quantum tunneling through a finite potential barrier is explained and quantitatively derived by solving Schrödinger's wave equation, which yields an exponentially decaying wave inside the classically forbidden region and a nonzero transmission probability."
      },
      {
        "id": "PHY302F_2023-24_Q14",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q14.png",
        "question": "13. 14. Tunnel effect can be explained on the basis of- (A) Schrodinger's Equation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "When two or more linearly independent eigenfunctions correspond to the same eigenvalue $E_n$, that eigenvalue is said to be degenerate."
      },
      {
        "id": "PHY302F_2023-24_Q15",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q15.png",
        "question": "14. 15. principle (D) De-Broglie Wavelength Which quantity is said to be",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Louis de Broglie proposed in 1924 that all moving material particles have an associated matter wave of wavelength $\\lambda = h/p$."
      },
      {
        "id": "PHY302F_2023-24_Q16",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q16.png",
        "question": "15. 16. (C) Eigen Functions (D) Operators The concept of matter wave was",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For electric-dipole vibrational-rotational (infrared) transitions of a harmonic diatomic molecule, the selection rules are $\\Delta v = \\pm 1$ (written $\\Delta n = \\pm 1$) and $\\Delta J = \\pm 1$ (written $\\Delta j = \\pm 1$)."
      },
      {
        "id": "PHY302F_2023-24_Q17",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q17.png",
        "question": "17. Sum of two Hermitian operators (A) Hermitian (B) Orthogonal (C) Commutation",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "If $\\hat{A}^\\dagger = \\hat{A}$ and $\\hat{B}^\\dagger = \\hat{B}$, then $(\\hat{A} + \\hat{B})^\\dagger = \\hat{A}^\\dagger + \\hat{B}^\\dagger = \\hat{A} + \\hat{B}$, so the sum of two Hermitian operators is always Hermitian."
      },
      {
        "id": "PHY302F_2023-24_Q18",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q18.png",
        "question": "17. 18. Sum of two Hermitian operators is- (A) Hermitian",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Heisenberg's position-momentum uncertainty relation is strictly $\\Delta x\\,\\Delta p \\ge \\hbar/2$, commonly written in order-of-magnitude textbook form as $\\Delta X \\cdot \\Delta p \\simeq \\hbar$ (option C)."
      },
      {
        "id": "PHY302F_2023-24_Q19",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q19.png",
        "question": "18. 19. (B) Orthogonal (C) Commutation (D) All of above",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The de Broglie relation between wavelength $\\lambda$ and momentum $p$ is $\\lambda = \\frac{h}{p}$."
      },
      {
        "id": "PHY302F_2023-24_Q20",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q20.png",
        "question": "(D) AX.Av h The correct expression is- 19. 20. 19.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For self-adjoint (Hermitian) operators ($A^\\dagger = A$, $B^\\dagger = B$), the adjoint of their product is $(AB)^\\dagger = B^\\dagger A^\\dagger = BA$."
      },
      {
        "id": "PHY302F_2023-24_Q21",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q21.png",
        "question": "21. 22. If there exist more than one eigen Function corresponding to a given eigen value, then the eigen",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "An eigenvalue that corresponds to two or more linearly independent eigenfunctions is called degenerate."
      },
      {
        "id": "PHY302F_2023-24_Q22",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q22.png",
        "question": "21. 22. If there exist more than one eigen Function corresponding to a given eigen value, then the eigen",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In the position representation of quantum mechanics, the linear momentum operator is $\\hat{\\vec{p}} = -i\\hbar\\nabla = -i\\hbar\\text{ grad}$."
      },
      {
        "id": "PHY302F_2023-24_Q23",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q23.png",
        "question": "(B) (C) (D) on egenerate Degenerate",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "The velocity operator is $\\hat{\\vec{v}} = \\frac{\\hat{\\vec{p}}}{m} = -\\frac{i\\hbar}{m}\\nabla$. Because $\\frac{1}{i} = -i$, option (A) $\\frac{\\hbar}{im}\\nabla$ and option (B) $-\\frac{i\\hbar}{m}\\nabla$ are mathematically identical and both strictly correct, with no combining option."
      },
      {
        "id": "PHY302F_2023-24_Q24",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q24.png",
        "question": "—ih 23 • 24. gra (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The second-order differential operator $\\nabla^2 = \\frac{\\partial^2}{\\partial x^2} + \\frac{\\partial^2}{\\partial y^2} + \\frac{\\partial^2}{\\partial z^2}$ is called the Laplacian operator."
      },
      {
        "id": "PHY302F_2023-24_Q25",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q25.png",
        "question": "25. the square of the magnitude of the wave function is called (A) Current density (B) Probability density",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Born's statistical interpretation, $|\\psi(\\vec{r}, t)|^2 = \\psi^*\\psi$ represents the probability density of finding the particle at position $\\vec{r}$ at time $t$."
      },
      {
        "id": "PHY302F_2023-24_Q26",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q26.png",
        "question": "25. the square of the magnitude of the wave function is called (A) Current density (B) Probability density",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $r^2 = x^2 + y^2 + z^2$ is a rotational scalar and $L_x = y p_z - z p_y$ is the generator of rotations about the $x$-axis, $[L_x, r^2] = [L_x, y^2] + [L_x, z^2] = -2i\\hbar yz + 2i\\hbar yz = 0$."
      },
      {
        "id": "PHY302F_2023-24_Q27",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q27.png",
        "question": "26. 27. (D) Volume density Which of the following is true- (A) [Lx,r2] = O",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By the normalization condition of quantum mechanics, a particle must exist somewhere in all space, so $\\int_{-\\infty}^{\\infty} |\\psi(\\vec{r}, t)|^2\\,d\\tau = 1$ (unity)."
      },
      {
        "id": "PHY302F_2023-24_Q28",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q28.png",
        "question": "27. 28. (D) [Lx,r2] = +1 The total probability of finding the particle in space must be",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Stern-Gerlach experiment (1922) showed that a beam of silver atoms passing through an inhomogeneous magnetic field splits into two discrete components, directly confirming space quantization of angular momentum."
      },
      {
        "id": "PHY302F_2023-24_Q29",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q29.png",
        "question": "29. The maximum degeneracy of an energy level with principle quantum number n is- 29.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a hydrogenic energy level with principal quantum number $n$, the orbital degeneracy is $\\sum_{l=0}^{n-1}(2l+1) = n^2$. Including the two electron spin states ($m_s = \\pm 1/2$), the maximum degeneracy is $2n^2$."
      },
      {
        "id": "PHY302F_2023-24_Q30",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q30.png",
        "question": "29. 30. The maximum degeneracy of an energy level with principle quantum number n is-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For a single-electron system ($s = 1/2$), the $l = 0$ ground state ($S$ level) has only a single total angular momentum value $j = 1/2$ (unsplit single level), whereas states with $l \\ge 1$ ($P, D, F, \\dots$) split via spin-orbit coupling into doublets ($j = l \\pm 1/2$)."
      },
      {
        "id": "PHY302F_2023-24_Q31",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q31.png",
        "question": "31. 1578 energy states are multi- states The total number of electrons in",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A subshell with orbital quantum number $l$ has $(2l + 1)$ magnetic orbitals ($m_l = -l, \\dots, +l$), each holding up to $2$ electrons with opposite spins, giving a maximum of $2(2l + 1)$ electrons."
      },
      {
        "id": "PHY302F_2023-24_Q32",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q32.png",
        "question": "32. 33. Ali vibrations producing a change in the electric dipole moment of molecule yield-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A molecular vibration is infrared (IR) active if and only if it produces a net change in the electric dipole moment of the molecule (whereas Raman activity requires a change in polarizability)."
      },
      {
        "id": "PHY302F_2023-24_Q33",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q33.png",
        "question": "32. 33. Ali vibrations producing a change in the electric dipole moment of molecule yield-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The ground-state electron configuration of sodium ($Z = 11$) is $1s^2 2s^2 2p^6 3s^1$. The lone valence electron in $3s^1$ has $L = 0$ ($S$), $S = 1/2$ ($2S + 1 = 2$), and $J = 1/2$, giving the ground-state term ${}^2S_{1/2}$ (printed as $2S_{1/2}$)."
      },
      {
        "id": "PHY302F_2023-24_Q34",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q34.png",
        "question": "33. 34. (D) X-ray spectra Sodium atom has 11 electrons. If the sequence in which the energy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Conservation of probability in quantum mechanics is expressed by the equation of continuity, $\\frac{\\partial \\rho}{\\partial t} + \\nabla \\cdot \\vec{J} = 0$, matching option (B)."
      },
      {
        "id": "PHY302F_2023-24_Q35",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q35.png",
        "question": "(B) (C) (D) 2S1/2 34.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The allowed values of energy $E$ for which the time-independent Schrödinger equation $\\hat{H}\\psi = E\\psi$ admits physically acceptable (well-behaved) solutions are called energy eigenvalues."
      },
      {
        "id": "PHY302F_2023-24_Q36",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q36.png",
        "question": "fif 36. 37. The ionization hydrogen atom is-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The ground-state energy of the hydrogen atom is $E_1 = -13.6\\text{ eV}$, so the ionization energy required to remove the electron to $E_\\infty = 0$ is $+13.6\\text{ eV}$."
      },
      {
        "id": "PHY302F_2023-24_Q37",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q37.png",
        "question": "fif 36. 37. The ionization hydrogen atom is-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The energy eigenvalues of a 1D quantum harmonic oscillator are $E_n = (n + \\frac{1}{2})h\\nu$. Setting $n = 0$ gives the zero-point energy $E_0 = \\frac{1}{2}h\\nu = 0.5h\\nu$."
      },
      {
        "id": "PHY302F_2023-24_Q38",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q38.png",
        "question": "(D) -0.52 ev 37. 38. (C) -13.6 eV",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Moseley's law is $\\sqrt{\\nu} = a(Z - b)$, where $b$ (or $\\sigma$) is the screening constant, $Z$ is the atomic number, and $a$ is a series-dependent proportionality constant (e.g., $a = \\sqrt{\\frac{3}{4}Rc}$ for $K_\\alpha$), not the screening constant, Rydberg constant, or atomic number. Thus 'None of these' (D) is correct."
      },
      {
        "id": "PHY302F_2023-24_Q39",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q39.png",
        "question": "(B) (C) (D) 5hv 2hv",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In an X-ray tube (Coolidge tube), X-rays are produced when high-energy electrons accelerated through a high potential strike a heavy-metal target (high atomic weight/number)."
      },
      {
        "id": "PHY302F_2023-24_Q40",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q40.png",
        "question": "40. The Lande g-factor for the 3P1 level of an atom is- (B) 3/2 (C) 5/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For the ${}^3P_1$ level, $2S + 1 = 3 \\implies S = 1$, $L = 1$ ($P$), and $J = 1$. The Landé $g$-factor is $g = 1 + \\frac{J(J+1) + S(S+1) - L(L+1)}{2J(J+1)} = 1 + \\frac{2 + 2 - 2}{4} = \\frac{3}{2}$."
      },
      {
        "id": "PHY302F_2023-24_Q41",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q41.png",
        "question": "40. The Lande g-factor for the 3P1 level of an atom is- (B) 3/2 (C) 5/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The potential energy of a 1D harmonic oscillator is $V(x) = \\frac{1}{2}kx^2$, whose graph is a parabola (parabolic potential)."
      },
      {
        "id": "PHY302F_2023-24_Q42",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q42.png",
        "question": "33. 34. (D) X-ray spectra Sodium atom has 11 electrons. If the sequence in which the energy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In spectroscopic term notation ($S, P, D, F$ corresponding to $L = 0, 1, 2, 3$), the letter $D$ in ${}^2D_{3/2}$ denotes orbital angular momentum quantum number $L = 2$."
      },
      {
        "id": "PHY302F_2023-24_Q43",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q43.png",
        "question": "42. 43. (C) Elliptical (D) Hyperbolic L-value for state is given",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "For electric dipole transitions in a single-electron atom, conservation of angular momentum and parity requires the orbital quantum number to change by $\\Delta l = \\pm 1$."
      },
      {
        "id": "PHY302F_2023-24_Q44",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q44.png",
        "question": "44. 45. Which of the following has the order of increasing energy ? (A) ID2, 31)2, 3F2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "By Hund's rules, states with higher spin multiplicity lie lower in energy (triplets ${}^3F_2, {}^3D_2$ below singlet ${}^1D_2$), and among states of the same multiplicity, larger $L$ lies lower ($F$ with $L=3$ below $D$ with $L=2$). Hence the increasing energy order is ${}^3F_2, {}^3D_2, {}^1D_2$."
      },
      {
        "id": "PHY302F_2023-24_Q45",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q45.png",
        "question": "44. 45. Which of the following has the order of increasing energy ? (A) ID2, 31)2, 3F2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Transitions ending at $n = 2$ produce the Balmer series: $n = 3 \\to 2$ is the first line ($H_\\alpha$) and $n = 4 \\to 2$ is the second line ($H_\\beta$) of the Balmer series."
      },
      {
        "id": "PHY302F_2023-24_Q46",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q46.png",
        "question": "series (D) Second line of Balmer series Schrodinger equation can be write as-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The time-independent Schrödinger equation $\\hat{H}\\Psi = E\\Psi$ rearranges directly to $H\\Psi - E\\Psi = 0$."
      },
      {
        "id": "PHY302F_2023-24_Q47",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q47.png",
        "question": "series (D) Second line of Balmer series Schrodinger equation can be write as-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "'For infrared' is a misprint for 'Far infrared'. The far-infrared (and microwave) spectrum of diatomic molecules corresponds to pure rotational transitions, i.e., the rotational spectrum."
      },
      {
        "id": "PHY302F_2023-24_Q48",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q48.png",
        "question": "48. 49. The splitting of a spectral line in the presence of an electric field is called-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The splitting of spectral lines under an external electric field is the Stark effect (magnetic field splitting is the Zeeman or Paschen-Back effect)."
      },
      {
        "id": "PHY302F_2023-24_Q49",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q49.png",
        "question": "48. 49. The splitting of a spectral line in the presence of an electric field is called-",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Russell-Saunders ($L$-$S$) coupling applies primarily to lighter (low-$Z$) atoms where electrostatic repulsion dominates over spin-orbit interaction, whereas $j$-$j$ coupling dominates in heavier atoms."
      },
      {
        "id": "PHY302F_2023-24_Q50",
        "year": "2023-24",
        "course_code": "PHY302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2023-24/Q50.png",
        "question": "49. 50. eeman e ect (C) Paschen-Back effect (D) Raman effect",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "In the rigid-rotor approximation, pure rotational transitions ($\\Delta J = +1$) occur at wavenumbers $\\bar{\\nu} = 2B(J + 1)$ for $J = 0, 1, 2, \\dots$, forming a series of many equally spaced lines separated by $2B$."
      }
    ]
  },
  "PHY302F_2024-25": {
    "id": "PHY302F_2024-25",
    "name": "PHY302F: Quantum Mechanics & Spectroscopy (2024-25)",
    "course_code": "PHY302F",
    "course_title": "Quantum Mechanics & Spectroscopy",
    "subject": "Physics",
    "year": "2024-25",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/tT7uTM35S-c?si=vM4AfTrw08Ty2qSv",
        "yt_id": "tT7uTM35S-c"
      }
    ],
    "questions": [
      {
        "id": "PHY302F_2024-25_Q1",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q01.png",
        "question": "I. 2. Vibrational rotational spectra are found in - (A) Absorption",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Vibrational-rotational transitions in molecules with a changing electric dipole moment occur in both absorption (standard infrared absorption spectroscopy) and emission (e.g., from heated gases or flames)."
      },
      {
        "id": "PHY302F_2024-25_Q2",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q02.png",
        "question": "I. 2. AJ = ±1 Vibrational rotational spectra are found in -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In a vibrational-rotational band, transitions with $\\Delta J = -1$ form the P-branch, $\\Delta J = 0$ (when allowed) form the Q-branch, and $\\Delta J = +1$ form the R-branch."
      },
      {
        "id": "PHY302F_2024-25_Q3",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q03.png",
        "question": "2. 3. (B) Emission- (C) Absorption & Emission both",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Electronic transitions in molecules involve energies of a few electron-volts, so molecular electronic spectra lie in the visible and ultraviolet (UV-Vis) region."
      },
      {
        "id": "PHY302F_2024-25_Q4",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q04.png",
        "question": "3. 4. n rue or branch of vibrational rotational spectrum is -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Molecular vibrational transitions correspond to photon energies of order $0.05\\text{–}0.5\\text{ eV}$, which lie in the infrared region of the electromagnetic spectrum."
      },
      {
        "id": "PHY302F_2024-25_Q5",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q05.png",
        "question": "4. 5. (B) Microwave region (C) Infraréd region (D) Far infrared region",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In Raman scattering, scattered lines having frequency lower than the incident (exciting) line ($\\nu < \\nu_0$) are called Stokes lines, whereas higher-frequency lines ($\\nu > \\nu_0$) are Anti-Stokes lines."
      },
      {
        "id": "PHY302F_2024-25_Q6",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q06.png",
        "question": "5. In Raman effect, the line of low frequency side of exciting lines are called - (A) Rayleigh lines",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "From the Rydberg formula $\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, the Rydberg constant $R$ has the dimensions of inverse length (wavenumber), namely $[M^0 L^{-1} T^0]$."
      },
      {
        "id": "PHY302F_2024-25_Q7",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q07.png",
        "question": "Rydberg 6. 7. The dimension of constant is -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using $\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ with $n_1 = 2$ and $n_2 = 3$: $\\frac{1}{\\lambda} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36}$, so $\\lambda = \\frac{36}{5R}$."
      },
      {
        "id": "PHY302F_2024-25_Q8",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q08.png",
        "question": "(C) [MO T-11 (D) [MO LI TOI 7. The electron in hydrogen atom jumps from third orbit to second orbit, the wavelength of emitted",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Since the momentum operator is $\\hat{\\vec{p}} = -i\\hbar\\vec{\\nabla}$, the velocity operator is $\\hat{\\vec{v}} = \\frac{\\hat{\\vec{p}}}{m} = \\frac{-i\\hbar}{m}\\vec{\\nabla}$."
      },
      {
        "id": "PHY302F_2024-25_Q9",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q09.png",
        "question": "(B) 36 (D) The velocity operator 13 is given 8.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Position $x$ and time $t$ are not canonically conjugate variables (nor does $\\Delta x \\cdot \\Delta t$ have the dimensions of action $\\hbar$), so $\\Delta x \\cdot \\Delta t \\ge \\hbar$ is incorrect. Options (A)–(C) are standard order-of-magnitude uncertainty relations for conjugate pairs."
      },
      {
        "id": "PHY302F_2024-25_Q10",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q10.png",
        "question": "9. IO. (D) 2m Which relation is not correct -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "According to Born's interpretation, $|\\Psi(\\vec{r}, t)|^2 = \\Psi^*\\Psi$ is the probability density of finding the particle per unit volume at position $\\vec{r}$ and time $t$."
      },
      {
        "id": "PHY302F_2024-25_Q11",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q11.png",
        "question": "11. 12. If for a function W, J tPYJ*dv = N, then normalization factor is - (D) N3/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "If $\\int \\Psi\\Psi^*\\,dv = N$, the normalized wave function is $\\Psi_{\\text{norm}} = \\frac{\\Psi}{\\sqrt{N}}$, where $\\sqrt{N}$ (the norm) is the dividing normalization factor in standard textbook convention."
      },
      {
        "id": "PHY302F_2024-25_Q12",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q12.png",
        "question": "11. 12. If for a function W, J tPYJ*dv = N, then normalization factor is - (D) N3/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The orthogonality condition is $\\int \\Psi_m \\Psi_n^*\\,dv = 0$ for two distinct wave functions ($m \\neq n$). The question omits the subscripts $m, n$ in a typesetting slip, intending option (B)."
      },
      {
        "id": "PHY302F_2024-25_Q13",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q13.png",
        "question": "9 8. 9. 5R (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "All eigenvalues of a Hermitian (self-adjoint) operator are strictly real numbers."
      },
      {
        "id": "PHY302F_2024-25_Q14",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q14.png",
        "question": "13. 14. (D) None of these The Eigen value of Hermitian operator are -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The time-independent Schrödinger equation $\\hat{H}\\Psi = E\\Psi$ is equivalently written as $H\\Psi - E\\Psi = 0$."
      },
      {
        "id": "PHY302F_2024-25_Q15",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q15.png",
        "question": "15. 16. Correc! form of one dimensional Schrodinger equation is - (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The 1D time-independent Schrödinger equation is $-\\frac{\\hbar^2}{2m}\\frac{d^2\\Psi}{dx^2} + V\\Psi = E\\Psi$, which rearranges to $\\frac{d^2\\Psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V)\\Psi = 0$ (option B)."
      },
      {
        "id": "PHY302F_2024-25_Q16",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q16.png",
        "question": "15. 16. Correc! form of one dimensional Schrodinger equation is - (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a particle in a stationary eigenstate $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$ of a 1D infinite box, the particle is equally likely to move left or right, so $\\langle p_x \\rangle = \\int_0^L \\psi_n (-i\\hbar\\frac{d\\psi_n}{dx})\\,dx = 0$."
      },
      {
        "id": "PHY302F_2024-25_Q17",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q17.png",
        "question": "(C) (D) d2v 2m d2tV h2 d2tP 2m",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Probability conservation is governed by the continuity equation $\\frac{\\partial\\rho}{\\partial t} + \\vec{\\nabla}\\cdot\\vec{J} = 0$, matching option (B)."
      },
      {
        "id": "PHY302F_2024-25_Q18",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q18.png",
        "question": "18:36 PHY 302 PHYSICS (Quantum Mechanics & Spectroscopy) AFFIX PRESCRIBED",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The energy levels of a 1D quantum harmonic oscillator are $E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega$, so the ground-state (zero-point) energy for $n = 0$ is $E_0 = \\frac{1}{2}\\hbar\\omega$."
      },
      {
        "id": "PHY302F_2024-25_Q19",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q19.png",
        "question": "2 1578 19. 20. The energy level of linear",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Since $E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega$, the spacing between adjacent energy levels is $E_{n+1} - E_n = \\hbar\\omega$, which is constant (equally spaced)."
      },
      {
        "id": "PHY302F_2024-25_Q20",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q20.png",
        "question": "2 1578 19. 20. The energy level of linear",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "By conservation of probability current, an incident particle must either be reflected or transmitted, so $R + T = 1$."
      },
      {
        "id": "PHY302F_2024-25_Q21",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q21.png",
        "question": "(D) Are continuous Have a separation which 2 increases with n",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "A classical particle with energy $E < V_0$ cannot enter the step region $V = V_0$ and is completely reflected at the boundary, giving $R = 1$ and $T = 0$."
      },
      {
        "id": "PHY302F_2024-25_Q22",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q22.png",
        "question": "31 0.5 21. 22. (B) Infinite",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a particle in a 1D infinite potential well of width $L$, $E_n = \\frac{n^2 h^2}{8mL^2}$. Substituting $h = 2\\pi\\hbar$ gives $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2}$."
      },
      {
        "id": "PHY302F_2024-25_Q23",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q23.png",
        "question": "For a particle in one dimensional 23. box of length L, the normalized wave function is - Esin",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Solving the 1D Schrödinger equation on $0 < x < L$ with $\\Psi(0) = \\Psi(L) = 0$ and normalizing $\\int_0^L |\\Psi_n(x)|^2\\,dx = 1$ yields $\\Psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$."
      },
      {
        "id": "PHY302F_2024-25_Q24",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q24.png",
        "question": "For a particle in one dimensional 23. box of length L, the normalized wave function is - Esin",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a rigid box of length $L$ spanning $0 \\le x \\le L$, the potential is $V = 0$ in the interior (including $x = L/2$) and rises to $V = \\infty$ (maximum) at the rigid walls $x = 0$ and $x = L$. Among points belonging to the box $[0, L]$, $x = L$ has the maximum potential."
      },
      {
        "id": "PHY302F_2024-25_Q25",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q25.png",
        "question": "21. Wn(x) = i (D) For a particle inside a rigid box 24.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In the ground state ($n = 1$), the probability density is $|\\Psi_1(x)|^2 = \\frac{2}{L}\\sin^2\\left(\\frac{\\pi x}{L}\\right)$, which attains its maximum at $\\frac{\\pi x}{L} = \\frac{\\pi}{2}$, i.e., $x = \\frac{L}{2}$."
      },
      {
        "id": "PHY302F_2024-25_Q26",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q26.png",
        "question": "26. 27. The value of [x, px] is - (A) 3ihp{ (B) 3ihxp?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Using the canonical commutator $[x, p_x] = i\\hbar$ and the identity $[x, f(p_x)] = i\\hbar \\frac{\\partial f}{\\partial p_x}$, we get $[x, p_x^3] = i\\hbar (3p_x^2) = 3i\\hbar p_x^2$."
      },
      {
        "id": "PHY302F_2024-25_Q27",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q27.png",
        "question": "26. 27. The value of [x, px] is - (A) 3ihp{ (B) 3ihxp?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The orbital angular momentum components obey the cyclic commutation relations $[L_x, L_y] = i\\hbar L_z$, $[L_y, L_z] = i\\hbar L_x$, and $[L_z, L_x] = i\\hbar L_y$."
      },
      {
        "id": "PHY302F_2024-25_Q28",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q28.png",
        "question": "(B) (C) 3i hxp: ih ih",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "$L^2$ commutes with all three Cartesian components $L_x, L_y, L_z$. For the raising operator $L_+ = L_x + iL_y$, the commutator is $[L_z, L_+] = +\\hbar L_+$ (while $[L_z, L_-] = -\\hbar L_-$), so (D) is incorrect."
      },
      {
        "id": "PHY302F_2024-25_Q29",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q29.png",
        "question": "(B) (D) 28. 29. —ihLz",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since $L_\\pm = L_x \\pm iL_y$, we have $[L_+, L_-] = [L_x + iL_y, L_x - iL_y] = -i[L_x, L_y] + i[L_y, L_x] = -2i(i\\hbar L_z) = 2\\hbar L_z$."
      },
      {
        "id": "PHY302F_2024-25_Q30",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q30.png",
        "question": "(B) [L2,Lyl = O The value of [L+, L-l is 29. 30. (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Applying the parity operator $\\hat{\\Pi}$ twice returns the original state, so $\\hat{\\Pi}^2 = \\hat{I}$. Hence its eigenvalues satisfy $\\lambda^2 = 1$, giving $\\lambda = +1$ (even parity) and $\\lambda = -1$ (odd parity)."
      },
      {
        "id": "PHY302F_2024-25_Q31",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q31.png",
        "question": "31. 32. The expectation value of z- Coordinate in the ground state of hydrogen atom is -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The ground-state wavefunction $\\psi_{100}(r)$ of the hydrogen atom is spherically symmetric (even parity), whereas $z$ is an odd function of coordinates. Therefore $\\langle z \\rangle = \\int |\\psi_{100}|^2 z \\, d^3r = 0$."
      },
      {
        "id": "PHY302F_2024-25_Q32",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q32.png",
        "question": "31. 32. The expectation value of z- Coordinate in the ground state of hydrogen atom is -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In spherical coordinates, the hydrogen atom eigenfunction $\\psi_{nlm}(r,\\theta,\\phi) = R_{nl}(r) Y_l^m(\\theta,\\phi)$ contains associated Laguerre polynomials in the radial part $R_{nl}(r)$ and associated Legendre polynomials in the polar angular part $\\Theta_{lm}(\\theta)$."
      },
      {
        "id": "PHY302F_2024-25_Q33",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q33.png",
        "question": "32. 33. 2 3 2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Bohr's quantization postulate states that the orbital angular momentum of an electron in the $n$-th stationary orbit is an integral multiple of $\\hbar = \\frac{h}{2\\pi}$, i.e., $L = \\frac{nh}{2\\pi}$."
      },
      {
        "id": "PHY302F_2024-25_Q34",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q34.png",
        "question": "(B) (D) Laguerre polynomial Hermite polynomial • Legendre & Laguerre",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In the fine structure of the $H_\\alpha$ transition ($n=3 \\to n=2$), electric dipole selection rules ($\\Delta l = \\pm 1, \\Delta j = 0, \\pm 1$) allow 7 transitions. Because levels with the same $n$ and $j$ are degenerate in Dirac fine-structure theory (neglecting the Lamb shift), two pairs coincide, leaving 5 distinct spectral lines."
      },
      {
        "id": "PHY302F_2024-25_Q35",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q35.png",
        "question": "35. 36. Which of the following series of hydrogen spectrum lies in the visible region ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Balmer series (transitions ending at $n_1 = 2$) lies in the visible region of the electromagnetic spectrum (Lyman is UV; Paschen and Brackett are IR)."
      },
      {
        "id": "PHY302F_2024-25_Q36",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q36.png",
        "question": "35. 36. Which of the following series of hydrogen spectrum lies in the visible region ?",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Brackett series corresponds to transitions from higher energy levels $n_2 = 5, 6, 7, \\dots$ down to $n_1 = 4$. Thus $n = 5$ to $n = 4$ is its first line."
      },
      {
        "id": "PHY302F_2024-25_Q37",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q37.png",
        "question": "36. 37. (B) Balmer series (C) Paschen series (D) Brackett series",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "Russell-Saunders coupling, where individual orbital angular momenta couple to form total $\\mathbf{L}$ and individual spins couple to form total $\\mathbf{S}$, which then couple to form $\\mathbf{J}$, is also called L-S coupling."
      },
      {
        "id": "PHY302F_2024-25_Q38",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q38.png",
        "question": "(B) (D) on = n = 5 ton = 3 n = 5 to n = 4,",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In hydrogen-like atoms, when the spin-orbit interaction is combined with the relativistic kinetic-energy (and Darwin) correction, the total fine-structure term shift depends only on $n$ and $j$: $\\Delta T = \\frac{R\\alpha^2 Z^4}{n^3}\\left(\\frac{1}{j+1/2} - \\frac{3}{4n}\\right)$."
      },
      {
        "id": "PHY302F_2024-25_Q39",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q39.png",
        "question": "39. Nuclear dimensions) are of the order of - - 10Å• 2 3fm S (C) 1 barn",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Atomic nuclei have radii given by $R = R_0 A^{1/3}$ with $R_0 \\approx 1.2\\text{ fm}$, so nuclear dimensions are on the order of a few femtometres ($2\\text{--}3\\text{ fm}$)."
      },
      {
        "id": "PHY302F_2024-25_Q40",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q40.png",
        "question": "39. Nuclear dimensions) are of the order of - - 10Å• 2 3fm S (C) 1 barn",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For $H_\\alpha$ ($3 \\to 2$): $\\frac{1}{\\lambda_\\alpha} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36} \\implies \\lambda_\\alpha = \\frac{36}{5R}$. For $H_\\beta$ ($4 \\to 2$): $\\frac{1}{\\lambda_\\beta} = R\\left(\\frac{1}{4} - \\frac{1}{16}\\right) = \\frac{3R}{16} \\implies \\lambda_\\beta = \\frac{16}{3R}$. Hence $\\frac{\\lambda_\\alpha}{\\lambda_\\beta} = \\frac{36/5}{16/3} = \\frac{108}{80} = \\frac{27}{20}$, so $20\\lambda_\\alpha = 27\\lambda_\\beta$."
      },
      {
        "id": "PHY302F_2024-25_Q41",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q41.png",
        "question": "S (C) 1 barn (D) Inm 40. Aa and AD are the wavelength of Ha and Hß line of Balmer series 20 respectively, then -",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The sodium yellow D-doublet consists of $D_1$ ($5896\\text{ \\AA}$, $3^2P_{1/2} \\to 3^2S_{1/2}$) and $D_2$ ($5890\\text{ \\AA}$, $3^2P_{3/2} \\to 3^2S_{1/2}$)."
      },
      {
        "id": "PHY302F_2024-25_Q42",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q42.png",
        "question": "41. 42. 20 = 27Aß to(A) = 27Aß •",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In alkaline earth atoms (two valence electrons following LS coupling), the electric dipole selection rule for total spin is $\\Delta S = 0$ (no singlet-triplet intercombination transitions in pure LS coupling). Also $\\Delta l = \\pm 1$ for the jumping electron and $\\Delta n$ is unrestricted."
      },
      {
        "id": "PHY302F_2024-25_Q43",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q43.png",
        "question": "(B) 5/2 31)3/2 3P3/2 3P1/2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The effective nuclear charge felt by an electron is $Z_{\\text{eff}} = Z - \\sigma$, where $\\sigma$ is the screening (shielding) constant. Rearranging gives $\\sigma = Z - Z_{\\text{eff}}$."
      },
      {
        "id": "PHY302F_2024-25_Q44",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q44.png",
        "question": "2d sin is - 44. 45. Xmtn — 2.2¯4 Xmin = 124 Å",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The condition $2d \\sin\\theta = n\\lambda$ for constructive interference of X-rays diffracted by crystal lattice planes of spacing $d$ is Bragg's law."
      },
      {
        "id": "PHY302F_2024-25_Q45",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q45.png",
        "question": "2d sin is - 44. 45. Xmtn — 2.2¯4 Xmin = 124 Å",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "By the Duane-Hunt law, the short-wavelength cutoff of continuous X-rays at accelerating voltage $V$ (in volts) is $\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{1.24 \\times 10^{-6}}{V}\\text{ m} = \\frac{12400}{V}\\text{ \\AA}$."
      },
      {
        "id": "PHY302F_2024-25_Q46",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q46.png",
        "question": "7) (D) Lenz law Mosley's law 45.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Given $\\lambda = 0.01\\text{ \\AA} = 10^{-12}\\text{ m}$, the photon momentum is $p = \\frac{h}{\\lambda} = \\frac{6.626 \\times 10^{-34}\\text{ J s}}{10^{-12}\\text{ m}} = 6.626 \\times 10^{-22}\\text{ kg m/s}$."
      },
      {
        "id": "PHY302F_2024-25_Q47",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q47.png",
        "question": "46. 47. (C) Xmin 12400 An X-ray has a wavelength",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For a diatomic molecule treated as a harmonic oscillator, the electric dipole selection rule for pure vibrational transitions is $\\Delta v = \\pm 1$."
      },
      {
        "id": "PHY302F_2024-25_Q48",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q48.png",
        "question": "1578 Rotational constant represented by - B",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The rotational energy levels of a rigid rotor are $E_J = \\frac{h^2}{8\\pi^2 I} J(J+1)$. Dividing by $hc$ to express in wavenumbers gives $F(J) = B J(J+1)$ with $B = \\frac{h}{8\\pi^2 I c}$."
      },
      {
        "id": "PHY302F_2024-25_Q49",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q49.png",
        "question": "1578 Rotational constant represented by - B",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "To exhibit a pure rotational (microwave) spectrum, a molecule must possess a permanent electric dipole moment. $\\text{H}_2$, $\\text{CO}_2$, and $\\text{CH}_4$ are symmetric nonpolar molecules, whereas $\\text{HCl}$ is polar."
      },
      {
        "id": "PHY302F_2024-25_Q50",
        "year": "2024-25",
        "course_code": "PHY302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2024-25/Q50.png",
        "question": "(A) (B) (C) (D) h",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "X-rays are electromagnetic waves discovered by W.C. Roentgen in 1895 and have very short wavelengths ($\\sim 0.01\\text{--}10\\text{ nm}$). Claiming they have very large wavelengths is incorrect."
      }
    ]
  },
  "PHY302F_2025-26": {
    "id": "PHY302F_2025-26",
    "name": "PHY302F: Quantum Mechanics & Spectroscopy (2025-26)",
    "course_code": "PHY302F",
    "course_title": "Quantum Mechanics & Spectroscopy",
    "subject": "Physics",
    "year": "2025-26",
    "total_questions": 50,
    "total_marks": 75,
    "duration_minutes": 90,
    "pattern": "50 MCQs (+1.5 Marks, No Negative Marking)",
    "videos": [
      {
        "title": "Full Paper Solution (Q1–Q50)",
        "url": "https://youtu.be/UMe_PLIXbbU?si=5pdVrbHFNTSAoURe",
        "yt_id": "UMe_PLIXbbU"
      }
    ],
    "questions": [
      {
        "id": "PHY302F_2025-26_Q1",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 1,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q01.png",
        "question": "Roll No. (In Figures) : Roll No. (In Words) : Time: 1:30 Hrs. : 1:30 aouuoanoouuoonn '",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since the potential is infinite outside the well, the wave function vanishes identically outside and, by continuity, must be zero at the boundaries of the well."
      },
      {
        "id": "PHY302F_2025-26_Q2",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 2,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q02.png",
        "question": "2--02-8 Sa mlolc Yu-t- PHY 302 PHYSICS (Quantum Mechanics & Spectroscopy)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The energy eigenvalues of a 1D quantum harmonic oscillator are $E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega$ for $n = 0, 1, 2, \\dots$, so the ground-state ($n=0$) energy is $\\frac{1}{2}\\hbar\\omega$."
      },
      {
        "id": "PHY302F_2025-26_Q3",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 3,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q03.png",
        "question": "is : (A) Zero inside the well (B) Zero at boundaries (C) Constant everywhere (D) Maximum at boundaries",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the non-relativistic Bohr/Schrödinger model of the hydrogen atom, the energy levels are $E_n = -\\frac{13.6}{n^2}\\text{ eV}$, depending only on the principal quantum number $n$."
      },
      {
        "id": "PHY302F_2025-26_Q4",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 4,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q04.png",
        "question": "3. 4. The energy' levels of the hydrogen atom depend on : (A) Principal",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "If $\\hat{A}^\\dagger = \\hat{A}$, $\\hat{B}^\\dagger = \\hat{B}$, and $[\\hat{A}, \\hat{B}] = 0$, then $(\\hat{A}\\hat{B})^\\dagger = \\hat{B}^\\dagger \\hat{A}^\\dagger = \\hat{B}\\hat{A} = \\hat{A}\\hat{B}$, so the product $\\hat{A}\\hat{B}$ is Hermitian."
      },
      {
        "id": "PHY302F_2025-26_Q5",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 5,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q05.png",
        "question": "5. 9612 The formation of electronic spectrum is due to : (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "In molecules, electronic transitions are accompanied by simultaneous changes in vibrational and rotational energies ($\\Delta E = \\Delta E_{\\text{el}} + \\Delta E_{\\text{vib}} + \\Delta E_{\\text{rot}}$), producing electronic band spectra."
      },
      {
        "id": "PHY302F_2025-26_Q6",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 6,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q06.png",
        "question": "5. 6. The formation of elcctronic spectrum is due to : (A) Change in Electronic",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "Inelastic scattering of light by molecules (Raman scattering) produces lower-frequency Stokes lines and higher-frequency anti-Stokes lines flanking the Rayleigh line."
      },
      {
        "id": "PHY302F_2025-26_Q7",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 7,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q07.png",
        "question": "6. 7. Energy (C) Change in Rotational Energy",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "For hydrogen ($Z=1$), the ground state ($n=1$) energy is $E_1 = -\\frac{13.6}{1^2}\\text{ eV} = -13.6\\text{ eV}$."
      },
      {
        "id": "PHY302F_2025-26_Q8",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 8,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q08.png",
        "question": "o serve In : (A) Hydrogen spectra (B) Optical spectra (C) X-ray spectra (D) Raman spectra",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Boundary conditions on a particle confined in an infinite potential well quantize the wavenumber $k_n = n\\pi/L$, yielding discrete energy eigenvalues $E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}$."
      },
      {
        "id": "PHY302F_2025-26_Q9",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 9,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q09.png",
        "question": "9. IO. The Zero point energy of a Harmonic oscillator is : (A) Zero",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The lowest (zero-point) energy of a quantum harmonic oscillator is $E_0 = \\frac{1}{2}\\hbar\\omega = \\frac{1}{2}h\\nu = 0.5h\\nu$."
      },
      {
        "id": "PHY302F_2025-26_Q10",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 10,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q10.png",
        "question": "9. IO. The Zero point energy of a Harmonic oscillator is : (A) Zero",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "For a particle of mass $m$ in a 1D infinite square well of length $L$, $E_n = \\frac{n^2 h^2}{8mL^2} = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}$ ($n = 1, 2, 3, \\dots$)."
      },
      {
        "id": "PHY302F_2025-26_Q11",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 11,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q11.png",
        "question": "(B) (C) (D) 5 hv 2hv",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "To normalize $\\Psi$ so that $\\int |A\\Psi|^2 dv = 1$, we need $|A|^2 \\int \\Psi \\Psi^* dv = |A|^2 N = 1$, which gives the normalization factor $A = \\frac{1}{\\sqrt{N}}$. None of the printed options equals $\\frac{1}{\\sqrt{N}}$ (option B gives $\\sqrt{N}$, the norm $\\|\\Psi\\|$, missing the reciprocal)."
      },
      {
        "id": "PHY302F_2025-26_Q12",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 12,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q12.png",
        "question": "(B) (C) (D) n2Tt2 2mL2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "MTA",
        "explanation": "Orthogonality is a relation between two distinct wave functions $\\Psi_m$ and $\\Psi_n$ ($m \\neq n$), defined by $\\int \\Psi_m^* \\Psi_n \\, dv = 0$. A single non-zero wave function cannot satisfy $\\int \\Psi \\Psi^* dv = \\int |\\Psi|^2 dv = 0$ (which forces $\\Psi \\equiv 0$). Both the question stem and option (B) suffer from a fatal misprint omitting the distinct indices $m, n$."
      },
      {
        "id": "PHY302F_2025-26_Q13",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 13,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q13.png",
        "question": "6. 7. 8. Energy (D) Change in all the three",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The specific energy values $E$ for which the time-independent Schrödinger equation $\\hat{H}\\psi = E\\psi$ yields well-behaved, physically acceptable solutions are called energy eigenvalues."
      },
      {
        "id": "PHY302F_2025-26_Q14",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 14,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q14.png",
        "question": "13. 14. The values of enerO' for which Schrodinger equation can be solved are called :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In quantum mechanics, physical observables are represented by Hermitian operators, and the expectation value $\\langle \\hat{A} \\rangle = \\int \\psi^* \\hat{A} \\psi \\, d\\tau$ of any Hermitian operator is always a real number."
      },
      {
        "id": "PHY302F_2025-26_Q15",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 15,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q15.png",
        "question": "Schrodinger equation solved are called : (A) Wave function (B) Eigen Values (C) Probable Values",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Heisenberg's energy-time uncertainty relation is $\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}$."
      },
      {
        "id": "PHY302F_2025-26_Q16",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 16,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q16.png",
        "question": "(C) (D An observable quantity None of the above is fully correct",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Since the eigenvalues of $\\hat{L}^2$ are $l(l+1)\\hbar^2$, the magnitude of orbital angular momentum is $L = \\sqrt{l(l+1)}\\hbar$."
      },
      {
        "id": "PHY302F_2025-26_Q17",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 17,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q17.png",
        "question": "17. 18. For p-electrons, possible I values (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In spectroscopic notation, $s, p, d, f$ subshells correspond to orbital angular momentum quantum numbers $l = 0, 1, 2, 3$ respectively. Thus $l = 1$ for $p$-electrons."
      },
      {
        "id": "PHY302F_2025-26_Q18",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 18,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q18.png",
        "question": "17. 18. For p-electrons, possible I values (A) (B)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "In light atoms (small $Z$), electrostatic repulsion between electrons is much stronger than spin-orbit interaction, so $L\\text{--}S$ (Russell-Saunders) coupling dominates."
      },
      {
        "id": "PHY302F_2025-26_Q19",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 19,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q19.png",
        "question": "18. 19. The coupling dominant atoms is : in",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The energy of the $n$-th stationary state of the hydrogen atom is $E_n = -\\frac{13.6}{n^2}\\text{ eV}$, which is proportional to $1/n^2$."
      },
      {
        "id": "PHY302F_2025-26_Q20",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 20,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q20.png",
        "question": "19. 20. (D) None The energy of hydrogen atom is proportional to :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The Balmer series ($n_1 = 2$) of the hydrogen emission spectrum lies in the visible region of the electromagnetic spectrum."
      },
      {
        "id": "PHY302F_2025-26_Q21",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 21,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q21.png",
        "question": "(B) (C) (D) 9612 IR",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The lowest energy (ground) state of the hydrogen atom corresponds to principal quantum number $n = 1$."
      },
      {
        "id": "PHY302F_2025-26_Q22",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 22,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q22.png",
        "question": "21. 22. 23. The ground state of hydrogen has:",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "D",
        "explanation": "The Rydberg constant is $R_\\infty = \\frac{m_e e^4}{8\\varepsilon_0^2 h^3 c}$, so it depends on the electron charge $e$, electron mass $m_e$, and speed of light $c$."
      },
      {
        "id": "PHY302F_2025-26_Q23",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 23,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q23.png",
        "question": "(B) (C) (D) Rydberg constant depends on : Electron charge",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the non-relativistic hydrogen atom, the degeneracy of the $n$-th energy level is $n^2$ (or $2n^2$ including electron spin), which depends on $n$ only."
      },
      {
        "id": "PHY302F_2025-26_Q24",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 24,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q24.png",
        "question": "22. 23. 24. Rydberg constant depen on :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The Bohr radius is $a_0 = \\frac{\\varepsilon_0 h^2}{\\pi m_e e^2}$, so it is proportional to $1/m_e$ (and to $h^2$ and $1/e^2$, and independent of $c$)."
      },
      {
        "id": "PHY302F_2025-26_Q25",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 25,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q25.png",
        "question": "23. 24. 25. (D) All of the above The degeneracy of hydrogen",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Calcium ($Z = 20$) has 20 electrons, giving the ground-state electronic configuration $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 = [\\text{Ar}]4s^2$."
      },
      {
        "id": "PHY302F_2025-26_Q26",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 26,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q26.png",
        "question": "configuration of Ca is : (C) (D) [Ar]4sl [Ar]4s2",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Calcium ($[\\text{Ar}]4s^2$) has its valence electrons in the $4s$ subshell; its principal optical spectral lines (including the strong resonance line at $422.7\\text{ nm}$) arise from transitions involving $4s - 4p$ orbitals."
      },
      {
        "id": "PHY302F_2025-26_Q27",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 27,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q27.png",
        "question": "26. 27. The Ca spectral lines are mainly due to transitions involving : (D) 3d—4s",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Fine structure splitting of atomic spectral lines (such as the triplet terms in calcium) arises from spin-orbit coupling between the electrons' orbital and spin angular momenta."
      },
      {
        "id": "PHY302F_2025-26_Q28",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 28,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q28.png",
        "question": "(D) 3d—4s Ca spectrum fine structure is due (C) (D) 3d — 4s",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "For electric dipole transitions between Zeeman sublevels in a magnetic field, the selection rule for the magnetic quantum number is $\\Delta m = 0$ ($\\pi$-component) or $\\Delta m = \\pm 1$ ($\\sigma$-components)."
      },
      {
        "id": "PHY302F_2025-26_Q29",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 29,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q29.png",
        "question": "to : (A) (B) (C) (D)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The Zeeman energy shift is $\\Delta E = g_J \\mu_B B m_J$, which is directly proportional to the applied magnetic field $B$."
      },
      {
        "id": "PHY302F_2025-26_Q30",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 30,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q30.png",
        "question": "gnetlc field B (C) 9612 30. The total angular momentum is : (A)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In atomic physics, the total electronic angular momentum vector is the vector sum of the total orbital angular momentum and total spin angular momentum: $\\vec{J} = \\vec{L} + \\vec{S}$."
      },
      {
        "id": "PHY302F_2025-26_Q31",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 31,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q31.png",
        "question": "30. The total angular momentum is : (B) (C) (D) The",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The hydrogen atom eigenfunctions $\\psi_{nlm}(r,\\theta,\\phi) = R_{nl}(r)Y_l^m(\\theta,\\phi)$ are products of radial associated Laguerre functions (characteristic of the Coulomb $1/r$ potential) and angular spherical harmonics (common to all central potentials). Between the choices, Laguerre functions specifically characterize the hydrogenic radial solutions."
      },
      {
        "id": "PHY302F_2025-26_Q32",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 32,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q32.png",
        "question": "30. The total angular momentum is : 31. 32. The hydrogen atom functions are called :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Solving the Schrödinger equation yields the wave function $\\psi(\\mathbf{r}, t)$, whose squared modulus $|\\psi(\\mathbf{r}, t)|^2$ gives the probability distribution for finding the particle."
      },
      {
        "id": "PHY302F_2025-26_Q33",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 33,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q33.png",
        "question": "31. 32. 33. The hydrogen atom functions are called :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Confinement in an infinite potential well imposes boundary conditions that allow only discrete (quantized) positive energy levels $E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}$."
      },
      {
        "id": "PHY302F_2025-26_Q34",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 34,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q34.png",
        "question": "32. 33. 34. guerre tuncuons (C) Hermite Polynomials",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Werner Heisenberg formulated the uncertainty principle in 1927."
      },
      {
        "id": "PHY302F_2025-26_Q35",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 35,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q35.png",
        "question": "C) 35. (A) (B) (C)",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The time-independent Schrödinger equation $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$ is a second-order differential equation involving the second spatial derivative of $\\psi$."
      },
      {
        "id": "PHY302F_2025-26_Q36",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 36,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q36.png",
        "question": "35. 36. Thc timc-indcpendent Schrödinger equation involves :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In the vector atom model (L-S coupling), the total orbital angular momentum is the vector sum of the individual electrons' orbital angular momenta: $\\vec{L} = \\sum \\vec{l}_i$."
      },
      {
        "id": "PHY302F_2025-26_Q37",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 37,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q37.png",
        "question": "econ (C) No derivatives (D) Third derivative In vector atom model, the total orbital angular momentum is :",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "The sodium D-doublet lies near $589\\text{ nm}$ ($D_1 = 589.6\\text{ nm}$, $D_2 = 589.0\\text{ nm}$). The other choices are hydrogen Balmer lines ($H_\\alpha, H_\\beta, H_\\delta$), so $589.0\\text{ nm}$ is the approximate wavelength."
      },
      {
        "id": "PHY302F_2025-26_Q38",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 38,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q38.png",
        "question": "(B) (C) (D) The Zero",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The upper state of the $D_2$ line ($3^2P_{3/2}$) has statistical weight (degeneracy) $2J+1 = 4$, whereas the upper state of $D_1$ ($3^2P_{1/2}$) has $2J+1 = 2$, yielding an intensity ratio $I(D_2):I(D_1) \\approx 2:1$."
      },
      {
        "id": "PHY302F_2025-26_Q39",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 39,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q39.png",
        "question": "(D) 9612 PHY 302 11 39.",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "Isolated atoms lack vibrational and rotational degrees of freedom; their spectral lines arise from electronic transitions between quantized atomic energy levels."
      },
      {
        "id": "PHY302F_2025-26_Q40",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 40,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q40.png",
        "question": "39. 40. Spectral lines in atoms correspond to : (A) Vibrational transitions",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Each element has a distinct nuclear charge $Z$ and electron configuration, producing a unique set of energy levels and characteristic spectral wavelengths."
      },
      {
        "id": "PHY302F_2025-26_Q41",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 41,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q41.png",
        "question": "(B) (D) 1 on otauon Electronic transitions",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A photon emitted in a transition of energy difference $E = \\Delta E$ has wavelength $\\lambda$ given by $E = h\\nu = \\frac{hc}{\\lambda}$."
      },
      {
        "id": "PHY302F_2025-26_Q42",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 42,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q42.png",
        "question": "(B) (C) (D) Electron differ",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Atomic line spectra are produced when bound electrons make transitions between discrete atomic energy levels, emitting or absorbing photons."
      },
      {
        "id": "PHY302F_2025-26_Q43",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 43,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q43.png",
        "question": "(C) (D) 9612 between energy levels Proton oscillations",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "Because atomic energy levels are quantized, the line spectrum of an element consists of sharp, discrete wavelengths."
      },
      {
        "id": "PHY302F_2025-26_Q44",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 44,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q44.png",
        "question": "43. 44. The line spectrum of an clement is : (A) Continuous",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "An emission line is produced when an excited electron drops from a higher energy level to a lower energy level and emits a photon carrying the energy difference."
      },
      {
        "id": "PHY302F_2025-26_Q45",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 45,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q45.png",
        "question": "(A) (B) (C) (D) Continuous",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "B",
        "explanation": "The Schrödinger equation governs the evolution of the quantum wave function, describing the probabilistic wave-mechanical behavior of microscopic particles."
      },
      {
        "id": "PHY302F_2025-26_Q46",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 46,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q46.png",
        "question": "(B) (C) (D) Moves to higher level Emits a photon while",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The probability current density $\\mathbf{J} = \\frac{\\hbar}{2mi}(\\psi^*\\nabla\\psi - \\psi\\nabla\\psi^*)$ obeys the continuity equation $\\frac{\\partial \\rho}{\\partial t} + \\nabla\\cdot\\mathbf{J} = 0$ and represents the flow of probability."
      },
      {
        "id": "PHY302F_2025-26_Q47",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 47,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q47.png",
        "question": "with : (B) (C) (D) Energy flow",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "A physically acceptable wave function must be finite, continuous, and single-valued at every point in space so that the probability density $|\\psi|^2$ is uniquely defined."
      },
      {
        "id": "PHY302F_2025-26_Q48",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 48,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q48.png",
        "question": "9612 47. Wave function must be : (A) Discontinuous (B) Infinite Single-valued",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "In quantum mechanics, the magnitude of the orbital angular momentum of the electron in a hydrogen atom is $L = \\sqrt{l(l+1)}\\hbar$ (whereas $m\\hbar$ is only the $z$-component $L_z$, and $n\\hbar$ is Bohr's older semi-classical postulate)."
      },
      {
        "id": "PHY302F_2025-26_Q49",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 49,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q49.png",
        "question": "47. Wave function must be : (A) Discontinuous (B) Infinite Single-valued (D) Undefined",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "C",
        "explanation": "The energy eigenfunctions of a 1D quantum harmonic oscillator have the form $\\psi_n(x) = N_n H_n(\\alpha x) e^{-\\alpha^2 x^2 / 2}$, i.e., Hermite polynomials multiplied by a Gaussian factor."
      },
      {
        "id": "PHY302F_2025-26_Q50",
        "year": "2025-26",
        "course_code": "PHY302F",
        "q_num": 50,
        "type": "MCQ",
        "marks": 1.5,
        "negative_marks": 0,
        "image": "assets/screenshots/PHY302F/2025-26/Q50.png",
        "question": "(B) (C) (D) nh mh",
        "options": {
          "A": "Option (A)",
          "B": "Option (B)",
          "C": "Option (C)",
          "D": "Option (D)"
        },
        "answer_key": "A",
        "explanation": "A linear restoring force $F = -kx$ corresponds to the quadratic harmonic oscillator potential energy $V(x) = \\frac{1}{2}kx^2$."
      }
    ]
  }
};
