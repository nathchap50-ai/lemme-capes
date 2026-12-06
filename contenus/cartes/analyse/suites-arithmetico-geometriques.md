---
notions: [suites-arithmetico-geometriques]
origine: lemme
relecture: a-relire
---

## Définir une suite arithmético-géométrique {#definition}
Il existe deux réels $a$ et $b$ tels que pour tout $n$, $u_{n+1} = a u_n + b$. Le cas utile est $a \neq 1$.

## Point fixe associé à $u_{n+1} = a u_n + b$ ($a \neq 1$) {#point-fixe}
$\ell = \dfrac{b}{1-a}$, unique solution de $x = ax + b$.

## Quelle suite auxiliaire introduire, et pourquoi marche-t-elle ? {#suite-auxiliaire}
$v_n = u_n - \ell$. Comme $\ell = a\ell + b$, on obtient $v_{n+1} = a(u_n - \ell) = a v_n$ : $(v_n)$ est géométrique de raison $a$.

## Terme général de $u_{n+1} = a u_n + b$ ($a \neq 1$) {#terme-general}
$u_n = a^n(u_0 - \ell) + \ell$ ; si la suite démarre à $u_1$ : $u_n = a^{n-1}(u_1 - \ell) + \ell$.

## Limite de $(u_n)$ selon $a$ (avec $a \neq 1$, $u_0 \neq \ell$) {#limite}
$|a| < 1$ : $\ell$ ; $a > 1$ : $+\infty$ si $u_0 > \ell$, $-\infty$ si $u_0 < \ell$ ; $a \leq -1$ : pas de limite. Si $u_0 = \ell$, la suite est constante.

## Le point fixe est-il toujours la limite ? {#point-fixe-limite}
Non : $u_0 = 1$, $u_{n+1} = 2u_n + 1$ a pour point fixe $-1$ et $u_n = 2^{n+1} - 1 \to +\infty$. Une limite finie, si elle existe, est le point fixe.

## La suite est-elle monotone ? {#monotonie}
Si $a > 0$, oui : $u_{n+1} - u_n = a^n(a-1)(u_0 - \ell)$ garde un signe constant. Si $a < 0$ et $u_0 \neq \ell$, non : les termes sont alternativement de part et d'autre de $\ell$.
