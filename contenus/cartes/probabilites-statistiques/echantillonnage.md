---
notions: [echantillonnage]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'un échantillon de taille $n$ d'une loi ? {#definition}
Une famille $(X_1,\dots,X_n)$ de variables **indépendantes** suivant toutes cette loi. Il modélise $n$ prélèvements avec remise, ou dans une population assez grande.

## Espérance et écart-type de la fréquence $F_n$ {#frequence}
$F_n=\frac{S_n}{n}$ avec $S_n\sim\mathcal{B}(n,p)$ : $E(F_n)=p$ et $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$.

## Écart-type de la moyenne d'un échantillon {#moyenne}
$\sigma(M_n)=\frac{\sigma}{\sqrt n}$ : pour diviser la dispersion par $2$, il faut multiplier $n$ par $4$.

## Intervalle de fluctuation par Bienaymé-Tchebychev {#intervalle-bt}
$P\left(|F_n-p|<\frac{\sqrt5}{\sqrt n}\right)\geq 1-\frac{1}{4n\cdot 5/n}=0{,}95$, quel que soit $p$. Valable mais très prudent.

## Fluctuation ou confiance ? {#fluctuation-confiance}
Fluctuation : $p$ est connu, on encadre la fréquence aléatoire $F_n$. Confiance : on observe une fréquence $f$ et on cherche à estimer $p$ inconnu.
