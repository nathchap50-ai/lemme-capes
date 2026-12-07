---
id: comparaison-serie-integrale-ce-1
type: contre-exemple
titre: "Même si f tend vers 0, la décroissance est indispensable"
notions: [comparaison-serie-integrale]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [serie-integrale-sans-monotonie]
origine: lemme
relecture: a-relire
---

## Énoncé
La fiche donne $\sin^2(\pi x)$ : série convergente, intégrale divergente, mais la fonction ne tend pas vers $0$. On cherche l'inverse, avec une fonction qui tend vers $0$.

Trouve une fonction $g:[1,+\infty[\,\to\mathbb{R}$ **continue, positive, de limite nulle en $+\infty$**, telle que $x\mapsto\int_1^{x}g(t)\,dt$ ait une limite finie en $+\infty$, mais que $\sum g(n)$ diverge. Vérifie toutes les propriétés, puis indique quelle hypothèse du théorème de comparaison série-intégrale fait défaut.

## Indices
1. L'intégrale ne voit que des aires, la série que des valeurs aux entiers.
2. Place en chaque entier $n\geq2$ une « bosse » triangulaire de hauteur $\frac1n$, nulle ailleurs : la série des hauteurs est la série harmonique.
3. Choisis la largeur de la bosse pour que son aire soit $\frac1{n^2}$.

## Étape clé
Une bosse triangulaire de hauteur $\frac1n$ et de base $\left[n-\frac1n,n+\frac1n\right]$ a pour aire $\frac12\cdot\frac2n\cdot\frac1n=\frac1{n^2}$ : la somme des aires converge, celle des hauteurs diverge.

## Corrigé
Pour $n\geq2$, notons $B_n=\left[n-\frac1n,n+\frac1n\right]$. Comme $\frac1n+\frac1{n+1}<1$, on a $n+\frac1n<(n+1)-\frac1{n+1}$ : ces intervalles sont deux à deux disjoints, inclus dans $\left[\frac32,+\infty\right[$, et $B_n\subset\left[n-\frac12,n+\frac12\right]$. On pose

$$
g(x)=\frac1n\bigl(1-n\lvert x-n\rvert\bigr)\ \text{ si } x\in B_n\ (n\geq2),\qquad g(x)=0\ \text{ sinon}.
$$

- **Continuité et positivité.** Sur $B_n$, $g$ est affine par morceaux, positive, et nulle aux extrémités ; elle est nulle ailleurs. Elle est donc continue et positive sur $[1,+\infty[$.
- **Limite nulle.** Sur $B_n$, $0\leq g\leq\frac1n$. Soit $N\geq3$ et $x\geq N$ : si $x\in B_n$, alors $n\geq x-\frac12\geq N-1$, donc $0\leq g(x)\leq\frac{1}{N-1}$ ; sinon $g(x)=0$. Ainsi $g(x)\to0$ quand $x\to+\infty$.
- **Série.** $g(n)=\frac1n$ pour $n\geq2$ : $\sum g(n)$ diverge, comme la série harmonique.
- **Intégrale.** L'intégrale de $g$ sur $B_n$ est l'aire d'un triangle de base $\frac2n$ et de hauteur $\frac1n$, soit $\frac1{n^2}$. La fonction $G:x\mapsto\int_1^xg(t)\,dt$ est croissante ($g\geq0$) et, pour tout $x\geq1$, majorée par la somme des aires des bosses rencontrées : $G(x)\leq\sum_{n=2}^{+\infty}\frac1{n^2}$. Croissante et majorée, $G$ a une limite finie en $+\infty$.

**Hypothèse manquante : la décroissance.** Pour $f$ décroissante, $\int_k^{k+1}f\leq f(k)\leq\int_{k-1}^kf$ relie les valeurs aux entiers aux aires. Ici $g$ monte et redescend sur chaque $B_n$ : la valeur $g(n)$ est grande devant l'aire de la bosse.

**À retenir.** Continuité, positivité et limite nulle ne suffisent pas : sans décroissance, la série $\sum f(n)$ et l'intégrale $\int^{+\infty}f$ peuvent être de natures différentes, dans les deux sens.

## Erreurs fréquentes
- Prendre des bosses de hauteur $\frac1n$ et de largeur fixe, par exemple $1$ : l'aire vaut alors environ $\frac1{2n}$, et l'intégrale diverge aussi.
- Oublier de vérifier que les bosses ne se chevauchent pas.
- Affirmer $g(x)\to0$ parce que $g(n)\to0$ : il faut contrôler $g$ entre les entiers.
