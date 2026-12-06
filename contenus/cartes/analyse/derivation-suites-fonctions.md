---
notions: [derivation-suites-fonctions]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de dérivation d'une limite de suite de fonctions {#theoreme}
Si les $f_n$ sont $C^1$ sur l'intervalle $I$, si $(f_n(x_0))$ converge pour un $x_0 \in I$ et si $(f_n')$ converge uniformément sur tout segment de $I$ vers $g$, alors $(f_n)$ converge uniformément sur tout segment vers $f$, de classe $C^1$, et $f' = g$.

## Quelle suite doit converger uniformément dans ce théorème ? {#quelle-suite}
La suite des **dérivées** $(f_n')$ (sur tout segment). Pour $(f_n)$, la convergence en un seul point suffit.

## Une suite $C^\infty$ qui converge uniformément vers une fonction non dérivable {#ce-racine}
$\sqrt{x^2 + \frac{1}{n^2}} \to |x|$ uniformément sur $\mathbb{R}$, avec un écart au plus $\frac1n$.

## $f_n \to 0$ uniformément mais $(f_n')$ diverge {#ce-sinus}
$f_n(x) = \frac{\sin(nx)}{n}$ : $|f_n| \leq \frac1n$, et $f_n'(\pi) = (-1)^n$.

## $f_n \to f$ uniformément, $f_n' \to g$ simplement, mais $f' \neq g$ {#ce-bosse}
$f_n(x) = \dfrac{x}{1 + n^2x^2}$ : $|f_n| \leq \frac{1}{2n}$, $f_n'(0) = 1$ pour tout $n$ et $f_n'(x) \to 0$ si $x \neq 0$. Donc $g(0) = 1 \neq 0 = f'(0)$.

## Pourquoi faut-il un point de convergence de $(f_n)$ ? {#point}
$f_n = n$ (constante) : les dérivées sont nulles, mais $(f_n)$ ne converge nulle part.

## Idée de la preuve {#preuve}
$f_n(x) = f_n(x_0) + \int_{x_0}^x f_n'$ ; on passe à la limite grâce à l'intégration d'une limite uniforme, puis le théorème fondamental de l'analyse donne $f' = g$.
