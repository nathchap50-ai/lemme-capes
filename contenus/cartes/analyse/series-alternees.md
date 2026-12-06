---
notions: [series-alternees]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Énonce le critère spécial des séries alternées. {#critere}
Si $(a_n)$ est décroissante et tend vers $0$, alors $\sum(-1)^na_n$ converge.

## Où se trouve la somme $S$ d'une série alternée vérifiant le critère ? {#encadrement}
Entre deux sommes partielles consécutives : $S_{2n+1}\leq S\leq S_{2n}$ pour $\sum(-1)^na_n$.

## Majoration et signe du reste d'une série alternée ? {#reste}
$|R_n|\leq a_{n+1}$, et $R_n$ a le signe de son premier terme $(-1)^{n+1}a_{n+1}$.

## Idée de la preuve du critère ? {#preuve}
$(S_{2n})$ décroît, $(S_{2n+1})$ croît, $S_{2n}-S_{2n+1}=a_{2n+1}\to0$ : suites adjacentes, même limite, donc $(S_n)$ converge.

## Contre-exemple sans l'hypothèse de décroissance ? {#sans-decroissance}
$a_n=\frac1{\sqrt n}+\frac{(-1)^n}{n}$ ($n\geq2$) : $a_n>0$, $a_n\to0$, mais $\sum(-1)^na_n=\sum\left(\frac{(-1)^n}{\sqrt n}+\frac1n\right)$ diverge.

## Que vaut $\sum_{n\geq1}\frac{(-1)^{n+1}}{n}$ ? {#ln2}
$\ln2$ (intégrer $\frac1{1+t}=\sum_{k=0}^{n-1}(-t)^k+\frac{(-t)^n}{1+t}$ sur $[0,1]$).

## $u_n\sim\frac{(-1)^n}{\sqrt n}$ : la série $\sum u_n$ converge-t-elle ? {#equivalent}
On ne peut pas conclure : les équivalents ne s'appliquent pas aux séries de signe variable. $u_n=\frac{(-1)^n}{\sqrt n}+\frac1n$ donne une série divergente.
