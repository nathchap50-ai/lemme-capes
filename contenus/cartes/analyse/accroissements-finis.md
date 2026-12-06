---
notions: [accroissements-finis]
origine: lemme
relecture: a-relire
---

## Énonce l'égalité des accroissements finis {#eaf}
Soit $a < b$ et $f : [a,b] \to \mathbb{R}$ continue sur $[a,b]$, dérivable sur $]a,b[$. Il existe $c \in \,]a,b[$ tel que $f(b) - f(a) = f'(c)(b-a)$.

## Énonce l'inégalité des accroissements finis (forme lipschitzienne) {#iaf}
Si $f$ est dérivable sur un **intervalle** $I$ et $|f'| \leq k$ sur $I$, alors $|f(x) - f(y)| \leq k|x-y|$ pour tous $x, y \in I$.

## Quelle fonction auxiliaire pour démontrer l'EAF ? {#auxiliaire}
$\varphi(x) = f(x) - f(a) - p(x-a)$ avec $p = \frac{f(b)-f(a)}{b-a}$ : $\varphi(a) = \varphi(b) = 0$, et Rolle donne $\varphi'(c) = 0$, soit $f'(c) = p$.

## L'égalité des accroissements finis vaut-elle pour une fonction à valeurs complexes ? {#complexe}
Non : $t \mapsto e^{it}$ sur $[0,2\pi]$ donne $f(2\pi) - f(0) = 0$ et $|f'| = 1$. L'inégalité, elle, reste vraie.

## Pourquoi faut-il un intervalle dans l'IAF ? {#intervalle}
Sur $\mathbb{R}^*$, la fonction égale à $0$ sur $]-\infty, 0[$ et à $1$ sur $]0, +\infty[$ a une dérivée nulle sans être constante.

## Point $c$ de l'EAF pour $f(x) = x^2$ sur $[a,b]$ {#c-carre}
$c = \frac{a+b}{2}$, car $b^2 - a^2 = (a+b)(b-a)$.

## Encadrement de $\ln(1+x)$ pour $x > 0$ {#ln}
$\frac{x}{1+x} < \ln(1+x) < x$ : EAF sur $[0,x]$, $\ln(1+x) = \frac{x}{1+c}$ avec $0 < c < x$.

## Réflexe : $u_{n+1} = f(u_n)$ et $|f'| \leq k < 1$ sur un intervalle stable contenant le point fixe $\ell$ {#suites}
$|u_{n+1} - \ell| \leq k|u_n - \ell|$, donc $|u_n - \ell| \leq k^n|u_0 - \ell|$ : convergence géométrique vers $\ell$.
