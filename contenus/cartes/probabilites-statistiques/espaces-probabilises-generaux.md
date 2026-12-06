---
notions: [espaces-probabilises-generaux]
origine: lemme
relecture: a-relire
---

## Définition d'une tribu sur $\Omega$ {#tribu}
Une partie $\mathcal{A}$ de $\mathcal{P}(\Omega)$ qui contient $\Omega$, est stable par passage au complémentaire et par réunion **dénombrable**. Elle contient alors $\varnothing$ et est stable par intersection dénombrable.

## Définition de la $\sigma$-additivité {#sigma-additivite}
Pour toute suite $(A_n)_{n\in\mathbb{N}}$ d'événements **deux à deux incompatibles**, $P\big(\bigcup_nA_n\big)=\sum_{n=0}^{+\infty}P(A_n)$.

## Énonce la continuité croissante {#continuite-croissante}
Si $A_n\subset A_{n+1}$ pour tout $n$, alors $P\big(\bigcup_nA_n\big)=\lim_{n\to+\infty}P(A_n)$. Preuve : on écrit la réunion comme réunion disjointe des $A_n\setminus A_{n-1}$.

## Énonce la continuité décroissante {#continuite-decroissante}
Si $A_{n+1}\subset A_n$ pour tout $n$, alors $P\big(\bigcap_nA_n\big)=\lim_{n\to+\infty}P(A_n)$ (passer aux complémentaires).

## Un événement de probabilité nulle est-il impossible ? {#negligeable}
Non. En lançant indéfiniment une pièce équilibrée, « ne jamais obtenir pile » contient l'issue $FFF\cdots$ mais a probabilité $\lim 2^{-n}=0$ : c'est un événement négligeable, pas l'événement impossible $\varnothing$.

## Existe-t-il une probabilité uniforme sur $\mathbb{N}$ ? {#pas-uniforme}
Non : si $P(\{n\})=c$ pour tout $n$, la $\sigma$-additivité donne $1=\sum_{n}c$, qui vaut $0$ si $c=0$ et $+\infty$ si $c>0$.
