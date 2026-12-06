---
id: inegalites-integrales-valeur-moyenne
titre: "Inégalités intégrales et valeur moyenne"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrale-segment]]"]
ouvre_sur: []
voir_aussi: ["[[bornes-atteintes]]", "[[theoreme-valeurs-intermediaires]]", "[[cauchy-schwarz]]", "[[theoreme-fondamental-analyse]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a<b$ et $f$ continue (ou continue par morceaux) sur $[a,b]$. La **valeur moyenne** de $f$ sur $[a,b]$ est

$$
\mu=\frac1{b-a}\int_a^bf(x)\,\mathrm{d}x .
$$

Pour $f$ positive, c'est la hauteur du rectangle de base $[a,b]$ qui a la même aire que le domaine sous la courbe.

## Énoncé

Soit $a<b$ et $f$, $g$ continues sur $[a,b]$.

1. **Croissance** : si $f\leq g$ sur $[a,b]$, alors $\int_a^bf\leq\int_a^bg$. Si de plus $f\neq g$ (les fonctions étant continues), l'inégalité est stricte.
2. **Inégalité de la moyenne** : si $m\leq f\leq M$ sur $[a,b]$, alors $m(b-a)\leq\int_a^bf\leq M(b-a)$, c'est-à-dire $m\leq\mu\leq M$.
3. **Majoration en valeur absolue** : $\left|\int_a^bf\right|\leq\int_a^b|f|\leq(b-a)\max_{[a,b]}|f|$, et $\left|\int_a^bfg\right|\leq\max_{[a,b]}|f|\int_a^b|g|$.
4. **Égalité de la moyenne** : il existe $c\in[a,b]$ tel que $f(c)=\mu$, c'est-à-dire $\int_a^bf=(b-a)f(c)$.

## Hypothèses à vérifier

- **Bornes dans l'ordre** ($a\leq b$) pour 1, 2 et 3 : avec $a>b$, toutes les inégalités changent de sens.
- **Continuité pour l'égalité de la moyenne** : $f$ valant $0$ sur $[0,1[$ et $1$ sur $[1,2]$ a pour valeur moyenne $\frac12$ sur $[0,2]$, valeur qu'elle ne prend jamais.
- **Continuité pour l'inégalité stricte** : $f=0$ et $g$ valant $1$ en $0$, $0$ ailleurs sur $[0,1]$ : $f\leq g$, $f\neq g$, et pourtant $\int_0^1f=\int_0^1g=0$.
- **Signe des facteurs** quand on multiplie des inégalités avant d'intégrer : de $t^2\leq t$ sur $[0,1]$, on déduit $t^2g(t)\leq tg(t)$ seulement si $g(t)\geq0$.

## Démonstration

**1.** $g-f$ est positive, donc $\int_a^b(g-f)\geq0$ par positivité ([[integrale-segment]]), et on conclut par linéarité. Si $f\neq g$, $g-f$ est continue, positive et non nulle, donc d'intégrale strictement positive (stricte positivité).

**2.** On applique 1 avec les fonctions constantes $m$ et $M$ : $\int_a^bm=m(b-a)$.

**3.** $-|f|\leq f\leq|f|$ et 1 donnent la première inégalité ; $|f|\leq\max|f|$ donne la seconde ; enfin $|fg|\leq\max|f|\cdot|g|$.

**4.** $f$ est continue sur le segment, donc bornée et atteint ses bornes ([[bornes-atteintes]]) : $m=f(x_1)$ et $M=f(x_2)$ avec $x_1,x_2\in[a,b]$. Par 2, $m\leq\mu\leq M$. Par le [[theoreme-valeurs-intermediaires]] appliqué à $f$ entre $x_1$ et $x_2$, il existe $c$ entre $x_1$ et $x_2$, donc dans $[a,b]$, tel que $f(c)=\mu$.

## Exemples et contre-exemples

- Valeur moyenne de $\sin$ sur $[0,\pi]$ : $\frac1\pi\int_0^\pi\sin=\frac2\pi\approx0{,}64$ ; celle de $x\mapsto x^2$ sur $[0,1]$ : $\frac13$, et non $\frac{f(0)+f(1)}2=\frac12$.
- $I_n=\int_0^1x^n\mathrm{e}^{-x}\,\mathrm{d}x$ : comme $x^{n+1}\leq x^n$ sur $[0,1]$, $(I_n)$ est décroissante ; et $0\leq I_n\leq\int_0^1x^n\,\mathrm{d}x=\frac1{n+1}$, donc $I_n\to0$.
- Pour $n\in\mathbb{N}^*$, $t\mapsto\frac1t$ est décroissante sur $[n,n+1]$, d'où $\frac1{n+1}\leq\int_n^{n+1}\frac{\mathrm{d}t}t=\ln\left(1+\frac1n\right)\leq\frac1n$.
- Si $f$ est continue sur un intervalle ouvert contenant $x$, $\frac1h\int_x^{x+h}f\to f(x)$ quand $h\to0$ : par l'égalité de la moyenne, le quotient vaut $f(c_h)$ avec $c_h$ entre $x$ et $x+h$, donc $c_h\to x$ et $f(c_h)\to f(x)$.

## Erreurs classiques

- Confondre la valeur moyenne de $f$ avec $\frac{f(a)+f(b)}2$ ; cela n'est vrai que pour $f$ affine.
- Intégrer une inégalité sans citer la croissance de l'intégrale, ou en la confondant avec la linéarité (rapport du jury bac+3 2026, épreuve écrite 1, exercice 2).
- Multiplier deux inégalités sans argument de signe (même rapport).
- Prouver une inégalité de fonctions comme $\mathrm{e}^t\geq1+t$ sur $[0,1]$ en la vérifiant seulement aux bornes (même rapport).
- Confondre la convergence d'une suite d'intégrales $(I_n)$ avec celle d'une intégrale généralisée (rapport bac+5 2026, épreuve 1, question 9).

## À l'oral

- **Leçons bac+5** : 37 (intégrales, primitives), 38 (calculs d'intégrales), 28 (suites d'intégrales : monotonie et limite par encadrement), 44 (valeur moyenne en physique : vitesse moyenne, intensité efficace). Au programme de terminale : positivité, croissance de l'intégrale, valeur moyenne. Dans le plan, ces propriétés précèdent les suites d'intégrales.
- **Développement possible** : $\lim\limits_{n\to+\infty}\int_0^1t^nf(t)\,\mathrm{d}t=0$ pour $f$ continue, puis $(n+1)\int_0^1t^nf(t)\,\mathrm{d}t\to f(1)$ ; ou l'égalité de la moyenne et son application à la dérivée de $x\mapsto\int_a^xf$.
- **Oral 1 bac+3** : énoncer l'égalité de la moyenne avec l'hypothèse de continuité, la démontrer (bornes atteintes et valeurs intermédiaires), donner le contre-exemple en escalier.

## Pour aller plus loin

Inégalité de Cauchy-Schwarz : pour $f$, $g$ continues sur $[a,b]$, $\left(\int_a^bfg\right)^2\leq\int_a^bf^2\int_a^bg^2$ ([[cauchy-schwarz]]). Égalité de la moyenne généralisée : si de plus $g\geq0$, il existe $c\in[a,b]$ tel que $\int_a^bfg=f(c)\int_a^bg$.
