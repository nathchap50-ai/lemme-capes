---
id: inegalite-bienayme-tchebychev
titre: "Inégalités de Markov et de Bienaymé-Tchebychev"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variance-ecart-type]]"]
ouvre_sur: ["[[loi-grands-nombres]]"]
voir_aussi: ["[[esperance]]", "[[echantillonnage]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

1. **Inégalité de Markov.** Soit $X$ une variable aléatoire **positive** admettant une espérance. Pour tout $a>0$,
   $$
   P(X\geq a)\leq\frac{E(X)}{a}.
   $$
2. **Inégalité de Bienaymé-Tchebychev.** Soit $X$ une variable aléatoire admettant une variance. Pour tout $\delta>0$,
   $$
   P\big(|X-E(X)|\geq\delta\big)\leq\frac{V(X)}{\delta^2}.
   $$
3. **Inégalité de concentration** (moyenne empirique). Si $X_1,\dots,X_n$ sont indépendantes, de même loi, d'espérance $\mu$ et de variance $V$, et $M_n=\frac1n\sum_{i=1}^nX_i$, alors pour tout $\delta>0$, $P\big(|M_n-\mu|\geq\delta\big)\leq\dfrac{V}{n\delta^2}$.

Preuves (cas fini) : pour Markov, $X\geq a\mathbf{1}_{(X\geq a)}$ et on prend l'espérance. Bienaymé-Tchebychev s'en déduit en appliquant Markov à $(X-E(X))^2$ et $a=\delta^2$. Le point 3 applique le point 2 à $M_n$, avec $E(M_n)=\mu$ et $V(M_n)=\frac{V}{n}$.

## Exemples et contre-exemples

- $X\sim\mathcal{B}(100;\frac12)$, $E(X)=50$, $V(X)=25$ : $P(|X-50|\geq 10)\leq\frac{25}{100}=\frac14$. La valeur exacte est environ $0{,}057$ : la majoration est valable mais grossière.
- Pour $\delta\leq\sigma(X)$, la majoration $\frac{V(X)}{\delta^2}\geq 1$ n'apporte rien.
- Markov sans positivité est faux : $X$ uniforme sur $\{-10,1\}$ donne $E(X)=-4{,}5$ et $P(X\geq 1)=\frac12>\frac{-4{,}5}{1}$.

## Erreurs classiques

- Appliquer Markov à une variable non positive.
- Oublier le carré : écrire $\frac{V(X)}{\delta}$ ou $\frac{\sigma(X)}{\delta^2}$.
- Confondre $P(|X-E(X)|\geq\delta)$ et $P(|X-E(X)|<\delta)\geq 1-\frac{V(X)}{\delta^2}$ (forme équivalente, à bien orienter).
- Présenter la borne comme une valeur approchée de la probabilité.

## À l'oral

Leçon 03 et leçon 28 (lien avec les limites, via la [[loi-grands-nombres|loi des grands nombres]]). En terminale (spécialité), l'inégalité de Bienaymé-Tchebychev et l'inégalité de concentration sont au programme, avec la recherche d'une taille d'échantillon suffisante.
