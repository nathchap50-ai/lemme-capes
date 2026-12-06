---
notions: [series-entieres-rayon]
origine: lemme
relecture: a-relire
---

## Énonce le lemme d'Abel {#abel}
Si $(a_n z_0^n)$ est bornée, alors $\sum a_n z^n$ converge absolument pour tout $z$ tel que $|z| < |z_0|$ (comparaison avec une série géométrique de raison $\frac{|z|}{|z_0|}$).

## Définis le rayon de convergence de $\sum a_n z^n$ {#definition}
$R = \sup\{ r \geq 0 : (a_n r^n) \text{ bornée} \} \in [0, +\infty]$. C'est un nombre, pas un intervalle.

## Que se passe-t-il pour $|z| < R$, $|z| > R$, $|z| = R$ ? {#trichotomie}
$|z| < R$ : convergence absolue. $|z| > R$ : $(a_n z^n)$ non bornée, divergence grossière. $|z| = R$ : tout est possible.

## Règle de d'Alembert pour une série entière {#dalembert}
Si $a_n \neq 0$ à partir d'un certain rang et $\left|\frac{a_{n+1}}{a_n}\right| \to \ell \in [0,+\infty]$, alors $R = \frac1\ell$.

## Rayon de $\sum \frac{x^{2n}}{4^n}$ {#lacunaire}
$R = 2$ : d'Alembert sur $u_n = \frac{|x|^{2n}}{4^n}$ donne le quotient $\frac{x^2}{4}$. Le quotient des coefficients n'a pas de sens (coefficients impairs nuls).

## Trois séries de rayon $1$ au comportement différent au bord {#bord}
$\sum x^n$ diverge en $\pm 1$ ; $\sum \frac{x^n}{n}$ diverge en $1$, converge en $-1$ ; $\sum \frac{x^n}{n^2}$ converge en $\pm 1$.

## Rayon de $\sum n a_n x^n$ comparé à celui de $\sum a_n x^n$ {#derivee}
Le même. Idem pour $\sum \frac{a_n}{n+1} x^{n+1}$.

## Rayons de $\sum \frac{x^n}{n!}$, $\sum n!\,x^n$, $\sum \sin(n)\,x^n$ {#exemples}
$+\infty$, $0$ et $1$ (pour le dernier : $|\sin n| \leq 1$ et $\sin n \not\to 0$).
