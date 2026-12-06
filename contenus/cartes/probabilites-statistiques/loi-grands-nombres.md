---
notions: [loi-grands-nombres]
origine: lemme
relecture: a-relire
---

## Énonce la loi faible des grands nombres avec ses hypothèses {#enonce}
Si $(X_n)_{n\geq 1}$ sont indépendantes, de même loi, d'espérance $\mu$ et de variance finie, et $M_n=\frac1n\sum_{i=1}^nX_i$, alors pour tout $\varepsilon>0$ : $P(|M_n-\mu|\geq\varepsilon)\to 0$.

## Preuve en une ligne {#preuve}
$E(M_n)=\mu$, $V(M_n)=\frac{\sigma^2}{n}$ par indépendance, puis Bienaymé-Tchebychev : $P(|M_n-\mu|\geq\varepsilon)\leq\frac{\sigma^2}{n\varepsilon^2}\to 0$.

## Cas des fréquences : majoration uniforme en $p$ {#frequences}
Pour des variables de Bernoulli de paramètre $p$ : $P(|F_n-p|\geq\varepsilon)\leq\frac{p(1-p)}{n\varepsilon^2}\leq\frac{1}{4n\varepsilon^2}$, car $p(1-p)\leq\frac14$.

## Après dix « pile », « face » devient-elle plus probable ? {#illusion}
Non : les lancers restent indépendants, $P(\text{face})=\frac12$. C'est la **fréquence** qui se stabilise ; l'écart entre nombres de piles et de faces ne se « compense » pas.

## Pourquoi l'indépendance est-elle nécessaire ? {#independance}
Si $X_1\sim\mathcal{B}(\frac12)$ et $X_n=X_1$ pour tout $n$, alors $M_n=X_1$ et $P(|M_n-\frac12|\geq\frac14)=1$ pour tout $n$.
