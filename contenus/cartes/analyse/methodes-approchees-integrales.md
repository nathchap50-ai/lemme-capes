---
notions: [methodes-approchees-integrales]
origine: lemme
relecture: a-relire
---

## Formule des trapèzes à $n$ intervalles {#trapezes}
$T_n=h\left(\frac{f(a)+f(b)}2+\sum_{k=1}^{n-1}f(a+kh)\right)$ avec $h=\frac{b-a}n$ ; c'est la moyenne des rectangles à gauche et à droite.

## Majoration de l'erreur des rectangles, avec ses hypothèses {#erreur-rectangles}
Si $f$ est de classe $C^1$ sur $[a,b]$ : $\left|\int_a^bf-R_n\right|\leq\frac{(b-a)^2M_1}{2n}$, $M_1=\max_{[a,b]}|f'|$.

## Majoration de l'erreur des trapèzes, avec ses hypothèses {#erreur-trapezes}
Si $f$ est de classe $C^2$ sur $[a,b]$ : $\left|\int_a^bf-T_n\right|\leq\frac{(b-a)^3M_2}{12n^2}$, $M_2=\max_{[a,b]}|f''|$.

## Majoration de l'erreur du point milieu {#erreur-milieu}
Si $f$ est de classe $C^2$ : $\frac{(b-a)^3M_2}{24n^2}$, la moitié de celle des trapèzes.

## Effet du doublement de $n$ sur les majorations {#doublement}
Divisée par $2$ pour les rectangles, par $4$ pour les trapèzes et le point milieu.

## Pour quelles fonctions les trapèzes sont-ils exacts ? {#exactitude}
Les fonctions affines. Pas pour $x^2$ : sur $[0,1]$, $T_1=\frac12$ alors que l'intégrale vaut $\frac13$.

## Position des approximations pour $f$ convexe {#convexe}
$M_n\leq\int_a^bf\leq T_n$ : les cordes sont au-dessus de la courbe, les tangentes au milieu en dessous.

## Nombre de trapèzes garantissant $|\ln2-T_n|<10^{-3}$ {#ln2}
$M_2=2$ sur $[1,2]$ : $\frac1{6n^2}<10^{-3}$ dès $n\geq13$.
