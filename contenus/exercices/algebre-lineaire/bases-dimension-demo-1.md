---
id: bases-dimension-demo-1
type: demonstration
titre: "Une base de polynômes de Bernstein (non normalisés)"
notions: [bases-dimension]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: [n-vecteurs-donc-base]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\in\mathbb{N}^*$. Pour $k\in\llbracket 0,n\rrbracket$, on pose $P_k=X^k(1-X)^{n-k}$. Montre que $(P_0,\dots,P_n)$ est une base de $\mathbb{R}_n[X]$.

## Indices
1. Combien la famille a-t-elle d'éléments ? Que suffit-il alors de montrer ?
2. Soit $\sum_{k=0}^{n}\lambda_kP_k=0$. Évalue en $0$ : quels $P_k$ ne s'annulent pas en $0$ ?
3. Pour continuer, divise par $X$ (dans $\mathbb{R}[X]$, c'est-à-dire simplifie) et recommence. Rédige une récurrence ou un raisonnement sur le plus petit indice non nul.

## Étape clé
Remarquer que $P_k$ est divisible par $X^k$ mais pas par $X^{k+1}$ : le coefficient de $X^k$ dans $P_k$ vaut $1$.

## Corrigé
Chaque $P_k$ est de degré $n$, donc dans $\mathbb{R}_n[X]$. La famille compte $n+1=\dim\mathbb{R}_n[X]$ éléments : il suffit de montrer qu'elle est libre.

Soient $\lambda_0,\dots,\lambda_n$ réels, non tous nuls, tels que $\sum_{k=0}^{n}\lambda_kP_k=0$. Notons $m$ le plus petit indice tel que $\lambda_m\neq 0$. Alors
$$
0=\sum_{k=m}^{n}\lambda_kX^k(1-X)^{n-k}=X^m\sum_{k=m}^{n}\lambda_kX^{k-m}(1-X)^{n-k}.
$$
Comme $\mathbb{R}[X]$ est intègre et $X^m\neq 0$, on obtient $Q=\sum_{k=m}^{n}\lambda_kX^{k-m}(1-X)^{n-k}=0$. Évaluons en $0$ : tous les termes avec $k>m$ s'annulent, et il reste $Q(0)=\lambda_m(1-0)^{n-m}=\lambda_m$. Donc $\lambda_m=0$, ce qui contredit le choix de $m$.

Ainsi tous les $\lambda_k$ sont nuls : la famille est libre, et c'est une base de $\mathbb{R}_n[X]$ puisqu'elle a $n+1$ éléments.

**Remarque.** Les polynômes de Bernstein $\binom{n}{k}X^k(1-X)^{n-k}$ forment donc aussi une base : on multiplie chaque vecteur par un scalaire non nul.

## Erreurs fréquentes
- Évaluer en $0$ et en $1$ seulement : on obtient $\lambda_0=0$ et $\lambda_n=0$, et l'on reste bloqué pour les autres coefficients.
- Utiliser l'argument des degrés distincts : ici tous les $P_k$ ont le même degré $n$.
