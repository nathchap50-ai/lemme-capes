---
id: sommes-de-riemann-calcul-1
type: calcul
titre: "Une limite de somme qui donne π/4"
notions: [sommes-de-riemann]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [somme-de-n-termes-tendant-vers-zero]
reponse: '\frac{\pi}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n\in\mathbb{N}^*$, on pose $S_n=\displaystyle\sum_{k=1}^n\frac{n}{n^2+k^2}$. Détermine $\lim\limits_{n\to+\infty}S_n$.

## Indices
1. Factorise $n^2$ au dénominateur de chaque terme.
2. Écris $S_n$ sous la forme $\frac1n\sum_{k=1}^nf\!\left(\frac kn\right)$ en identifiant $f$.
3. $f(x)=\frac1{1+x^2}$ est continue sur $[0,1]$ ; une primitive est $\arctan$.

## Étape clé
Faire apparaître le facteur $\frac1n$ et une fonction $f$ indépendante de $n$, continue sur $[0,1]$.

## Corrigé
Pour $k\in\llbracket 1,n\rrbracket$,

$$
\frac{n}{n^2+k^2}=\frac{n}{n^2\left(1+\left(\frac kn\right)^2\right)}=\frac1n\cdot\frac{1}{1+\left(\frac kn\right)^2},
$$

donc $S_n=\frac1n\sum_{k=1}^nf\!\left(\frac kn\right)$ avec $f:x\mapsto\frac1{1+x^2}$. La fonction $f$ est continue sur $[0,1]$, donc, par le théorème sur les sommes de Riemann (rectangles à droite),

$$
\lim_{n\to+\infty}S_n=\int_0^1\frac{\mathrm{d}x}{1+x^2}=\big[\arctan x\big]_0^1=\frac\pi4 .
$$

Contrôle : $f$ est décroissante sur $[0,1]$, donc la somme à droite minore l'intégrale : $S_n\leq\frac\pi4$ pour tout $n$. Par exemple $S_1=\frac12$ et $S_2=\frac25+\frac14=0{,}65$, à comparer à $\frac\pi4\approx0{,}785$.

## Erreurs fréquentes
- Affirmer que $S_n\to0$ parce que chaque terme tend vers $0$.
- Écrire $\frac1n\sum f(k/n)\to\int_0^1 f$ sans mentionner la continuité de $f$ sur $[0,1]$.
- Se tromper de primitive : $\ln(1+x^2)$ est une primitive de $\frac{2x}{1+x^2}$, pas de $\frac1{1+x^2}$.
