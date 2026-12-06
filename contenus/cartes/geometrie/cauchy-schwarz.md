---
notions: [cauchy-schwarz]
origine: lemme
relecture: a-relire
---

## Inégalité de Cauchy-Schwarz et cas d'égalité {#enonce}
$|\langle x,y\rangle|\leq\|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.

## Idée de la preuve par le discriminant {#preuve}
Pour $x\neq 0$, $t\mapsto\|tx+y\|^2=t^2\|x\|^2+2t\langle x,y\rangle+\|y\|^2$ est un trinôme positif, donc de discriminant $\leq 0$. Le cas $x=0$ se traite à part.

## Inégalité triangulaire et son cas d'égalité {#minkowski}
$\|x+y\|\leq\|x\|+\|y\|$, avec égalité si et seulement si l'un des vecteurs est un multiple **positif** de l'autre (ou nul).

## Forme dans $\mathbb{R}^n$ {#rn}
$\left(\sum a_ib_i\right)^2\leq\left(\sum a_i^2\right)\left(\sum b_i^2\right)$ ; avec $b_i=1$, $\left(\sum a_i\right)^2\leq n\sum a_i^2$.

## Forme intégrale {#integrale}
Pour $f,g$ continues sur $[a,b]$ : $\left(\int_a^bfg\right)^2\leq\int_a^bf^2\int_a^bg^2$.
