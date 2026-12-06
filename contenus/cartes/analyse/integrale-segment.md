---
notions: [integrale-segment]
origine: lemme
relecture: a-relire
---

## Comment définit-on l'intégrale au lycée ? {#def-lycee}
Pour $f$ continue et positive sur $[a,b]$ : l'aire, en unités d'aire, du domaine entre la courbe, l'axe des abscisses et les droites $x=a$, $x=b$. Pour $f$ de signe quelconque : $F(b)-F(a)$ avec $F$ primitive de $f$ (existence admise).

## Intégrale d'une fonction en escalier {#escalier}
Si $\varphi$ vaut $c_i$ sur $]x_{i-1},x_i[$ pour une subdivision $a=x_0<\dots<x_n=b$ : $\int\varphi=\sum_{i=1}^n(x_i-x_{i-1})c_i$, indépendamment de la subdivision adaptée.

## Quel théorème garantit l'existence de l'intégrale d'une fonction continue sur un segment ? {#existence}
Le théorème de Heine (continuité uniforme sur un segment) : il fournit des fonctions en escalier $\varphi\leq f\leq\psi$ avec $\psi-\varphi\leq\varepsilon$.

## Énoncer la stricte positivité de l'intégrale {#stricte-positivite}
Si $a<b$, $f$ **continue** et **positive** sur $[a,b]$ et $\int_a^b f=0$, alors $f$ est nulle sur $[a,b]$.

## Contre-exemple : positive, d'intégrale nulle, non nulle {#ce-stricte}
$f=1$ en $0$, $f=0$ sur $]0,1]$ : continue par morceaux, positive, non nulle, $\int_0^1 f=0$. La continuité est indispensable.

## Une fonction bornée non intégrable {#dirichlet}
$\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$ : les fonctions en escalier qui la minorent ont une intégrale $\leq 0$, celles qui la majorent une intégrale $\geq 1$.

## Condition pour intégrer une inégalité $f\leq g$ {#croissance}
Les bornes doivent être dans l'ordre : $a\leq b$. Alors $\int_a^b f\leq\int_a^b g$. Si $a>b$, l'inégalité change de sens.

## L'intégrale est-elle l'aire sous la courbe ? {#aire}
Seulement si $f\geq 0$ et $a\leq b$. En général, l'aire du domaine entre la courbe et l'axe est $\int_a^b|f|$ ; par exemple $\int_{-1}^1x\,\mathrm{d}x=0$ mais l'aire vaut $1$.
