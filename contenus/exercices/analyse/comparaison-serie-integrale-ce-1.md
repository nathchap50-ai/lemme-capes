---
id: comparaison-serie-integrale-ce-1
type: contre-exemple
titre: "Sans décroissance, série et intégrale divergent l'une de l'autre"
notions: [comparaison-serie-integrale]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [serie-integrale-sans-monotonie]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve une fonction $f:[1,+\infty[\,\to\mathbb{R}$ **continue et positive** telle que la série $\sum_{n\geq1}f(n)$ converge, mais que $\int_1^{x}f(t)\,dt$ tende vers $+\infty$ quand $x\to+\infty$. Vérifie toutes les propriétés, puis indique quelle hypothèse du théorème de comparaison série-intégrale fait défaut.

## Indices
1. Le plus simple : une fonction nulle en chaque entier.
2. Une fonction périodique de période $1$, positive et non nulle, a une intégrale sur $[1,x]$ qui croît à peu près linéairement.
3. Essaie $f(x)=\sin^2(\pi x)$ et linéarise.

## Étape clé
Comprendre que les valeurs de $f$ aux entiers ne contrôlent l'intégrale que si $f$ est monotone entre deux entiers consécutifs.

## Corrigé
Soit $f(x)=\sin^2(\pi x)$ sur $[1,+\infty[$.

- $f$ est continue (composée de fonctions continues) et positive (carré).
- Pour tout entier $n\geq1$, $\sin(\pi n)=0$, donc $f(n)=0$ : la série $\sum f(n)$ est la série nulle, qui converge (de somme $0$).
- Par linéarisation, $\sin^2(\pi t)=\frac{1-\cos(2\pi t)}{2}$, donc pour $x\geq1$ :

$$
\int_1^x\sin^2(\pi t)\,dt=\left[\frac t2-\frac{\sin(2\pi t)}{4\pi}\right]_1^x=\frac{x-1}{2}-\frac{\sin(2\pi x)}{4\pi}\geq\frac{x-1}{2}-\frac{1}{4\pi}\xrightarrow[x\to+\infty]{}+\infty .
$$

L'hypothèse manquante est la **décroissance** : $f$ oscille entre $0$ et $1$ sur chaque intervalle $[n,n+1]$, donc l'inégalité $\int_n^{n+1}f\leq f(n)$ est fausse ($\frac12>0$).

**Variante dans l'autre sens.** Pour obtenir une intégrale convergente et une série divergente, on place en chaque entier $n\geq2$ une « bosse » triangulaire de hauteur $1$ et de base $\left[n-\frac1{n^2},n+\frac1{n^2}\right]$ (ces bases sont deux à deux disjointes), la fonction $g$ étant nulle ailleurs. Alors $g$ est continue et positive, $g(n)=1$ pour $n\geq2$, donc $\sum g(n)$ diverge grossièrement ; la bosse en $n$ a pour aire $\frac1{n^2}$, donc $x\mapsto\int_1^xg$ est croissante et majorée par $\sum_{n=2}^{+\infty}\frac1{n^2}$ : elle a une limite finie.

## Erreurs fréquentes
- Proposer une fonction qui n'est pas positive (par exemple $\sin(\pi x)$) : l'intégrale de $\sin(\pi t)$ reste bornée et ne tend pas vers $+\infty$.
- Oublier de vérifier la continuité ou de calculer réellement l'intégrale.
