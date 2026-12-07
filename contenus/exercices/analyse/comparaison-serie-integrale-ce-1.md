---
id: comparaison-serie-integrale-ce-1
type: contre-exemple
titre: "Une intégrale qui a une limite, une série qui diverge grossièrement"
notions: [comparaison-serie-integrale]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [serie-integrale-sans-monotonie, integrale-converge-donc-f-tend-vers-0]
origine: lemme
relecture: a-relire
---

## Énoncé
La fiche donne $\sin^2(\pi x)$ : série convergente, intégrale divergente. On cherche l'inverse, en plus fort.

Trouve une fonction $g:[1,+\infty[\,\to\mathbb{R}$ **continue et positive** telle que $x\mapsto\int_1^{x}g(t)\,dt$ ait une limite finie en $+\infty$, mais que $g(n)\to+\infty$ (donc que $\sum g(n)$ diverge grossièrement). Vérifie toutes les propriétés, puis indique quelle hypothèse du théorème de comparaison série-intégrale fait défaut.

## Indices
1. L'intégrale ne voit que des aires : $g$ peut être très grande sur des intervalles très courts.
2. Place en chaque entier $n\geq2$ une « bosse » triangulaire de hauteur $n$, nulle ailleurs.
3. Choisis la demi-largeur de la bosse pour que son aire soit $\frac1{n^2}$.

## Étape clé
Une bosse triangulaire de hauteur $n$ et de base $\left[n-\frac{1}{n^3},n+\frac{1}{n^3}\right]$ a pour aire $\frac12\cdot\frac{2}{n^3}\cdot n=\frac{1}{n^2}$ : la somme des aires converge, alors que les hauteurs tendent vers $+\infty$.

## Corrigé
Pour $n\geq2$, notons $B_n=\left[n-\frac1{n^3},n+\frac1{n^3}\right]$. Comme $\frac1{n^3}\leq\frac18<\frac12$, ces intervalles sont deux à deux disjoints et inclus dans $[1,+\infty[$. On pose

$$
g(x)=n\bigl(1-n^3\lvert x-n\rvert\bigr)\ \text{ si } x\in B_n\ (n\geq2),\qquad g(x)=0\ \text{ sinon}.
$$

- **Continuité et positivité.** Sur $B_n$, $g$ est affine par morceaux, positive, et vaut $0$ aux extrémités de $B_n$ ; elle est nulle et continue en dehors des $B_n$. Elle est donc continue et positive sur $[1,+\infty[$.
- **Valeurs aux entiers.** $g(1)=0$ et $g(n)=n$ pour $n\geq2$ : $g(n)\to+\infty$, la série $\sum g(n)$ diverge grossièrement.
- **Intégrale.** L'intégrale de $g$ sur $B_n$ est l'aire d'un triangle de base $\frac{2}{n^3}$ et de hauteur $n$, soit $\frac{1}{n^2}$. La fonction $G:x\mapsto\int_1^xg(t)\,dt$ est croissante ($g\geq0$) et, pour tout $x\geq1$, $G(x)$ est au plus la somme des aires des bosses rencontrées :

$$
G(x)\leq\sum_{n=2}^{N}\frac{1}{n^2}\leq\sum_{n=2}^{+\infty}\frac{1}{n^2}\quad\text{avec } N=\lfloor x\rfloor+1 .
$$

Croissante et majorée, $G$ a une limite finie en $+\infty$ (théorème de la limite monotone).

**Hypothèse manquante : la décroissance.** Pour une fonction décroissante, $f(k)\leq\int_{k-1}^kf$ interdit à $f(k)$ d'être grand quand l'intégrale est petite. Ici $g$ monte et redescend sur chaque $B_n$.

**À retenir.** Même continue et positive, une fonction dont l'intégrale sur $[1,+\infty[$ a une limite finie peut ne pas tendre vers $0$, et même ne pas être bornée.

## Erreurs fréquentes
- Choisir des bosses de hauteur $n$ et de demi-largeur $\frac1{n^2}$ : l'aire vaut alors $\frac1n$, et l'intégrale tend vers $+\infty$.
- Oublier de vérifier que les bosses ne se chevauchent pas.
- Conclure à la convergence de l'intégrale sans argument de monotonie : c'est la positivité de $g$ qui rend $G$ croissante.
