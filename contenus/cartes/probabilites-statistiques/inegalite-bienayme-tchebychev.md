---
notions: [inegalite-bienayme-tchebychev]
origine: lemme
relecture: a-relire
---

## Énonce l'inégalité de Markov avec ses hypothèses {#markov}
Si $X$ est une variable aléatoire **positive** admettant une espérance, pour tout $a>0$ : $P(X\geq a)\leq\dfrac{E(X)}{a}$.

## Idée de la preuve de l'inégalité de Markov {#preuve-markov}
$X\geq a\,\mathbf{1}_{(X\geq a)}$ car $X\geq 0$ ; on prend l'espérance : $E(X)\geq aP(X\geq a)$.

## Énonce l'inégalité de Bienaymé-Tchebychev {#bt}
Si $X$ admet une variance, pour tout $\delta>0$ : $P\big(|X-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{\delta^2}$. Elle s'obtient en appliquant Markov à $(X-E(X))^2$ avec $a=\delta^2$.

## Forme « minorante » de Bienaymé-Tchebychev {#forme-minorante}
$P\big(|X-E(X)|<\delta\big)\geq 1-\dfrac{V(X)}{\delta^2}$ : passage à l'événement contraire.

## Inégalité de concentration pour une moyenne empirique {#concentration}
Si $X_1,\dots,X_n$ sont indépendantes, de même loi, d'espérance $\mu$ et de variance $V$, et $M_n=\frac1n\sum X_i$ : $P(|M_n-\mu|\geq\delta)\leq\dfrac{V}{n\delta^2}$.

## La borne de Bienaymé-Tchebychev est-elle une bonne approximation ? {#grossiere}
Non, c'est une majoration souvent grossière : pour $X\sim\mathcal{B}(100,\frac12)$, elle donne $P(|X-50|\geq 10)\leq\frac14$ alors que la valeur exacte est environ $0{,}057$. Pour $\delta\leq\sigma(X)$, elle n'apporte rien.
