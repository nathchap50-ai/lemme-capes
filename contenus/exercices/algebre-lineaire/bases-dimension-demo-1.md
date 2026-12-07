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
Soit $n\in\mathbb{N}^*$ et $\mathcal{P}_n$ l'espace des fonctions polynomiales réelles de degré au plus $n$, de dimension $n+1$. Pour $k\in\llbracket 0,n\rrbracket$, on pose $P_k(x)=x^k(1-x)^{n-k}$. Montre que $(P_0,\dots,P_n)$ est une base de $\mathcal{P}_n$.

## Indices
1. Combien la famille a-t-elle d'éléments ? Que suffit-il alors de montrer ?
2. Soit $\sum_{k=0}^{n}\lambda_kP_k=0$. Évalue en $0$ : quels $P_k$ ne s'annulent pas en $0$ ?
3. Pour continuer, considère le plus petit indice $m$ tel que $\lambda_m\neq 0$, divise par $x^m$ pour $x\neq 0$, puis fais tendre $x$ vers $0$.

## Étape clé
Remarquer que $P_k(x)=x^k\times(\text{fonction qui vaut }1\text{ en }0)$ : en divisant par $x^m$ puis en faisant tendre $x$ vers $0$, seul le terme d'indice $m$ survit.

## Corrigé
Chaque $P_k$ est polynomiale de degré $n$, donc dans $\mathcal{P}_n$. La famille compte $n+1=\dim\mathcal{P}_n$ éléments : il suffit de montrer qu'elle est libre.

Soient $\lambda_0,\dots,\lambda_n$ réels, non tous nuls, tels que $\sum_{k=0}^{n}\lambda_kP_k(x)=0$ pour tout réel $x$. Notons $m$ le plus petit indice tel que $\lambda_m\neq 0$. Pour $x\neq 0$, en divisant par $x^m$ :
$$
Q(x)=\sum_{k=m}^{n}\lambda_kx^{k-m}(1-x)^{n-k}=0.
$$
La fonction $Q$ est polynomiale, donc continue, et nulle sur $\mathbb{R}^*$ ; par passage à la limite en $0$, $Q(0)=0$. Or tous les termes avec $k>m$ s'annulent en $0$, et il reste $Q(0)=\lambda_m(1-0)^{n-m}=\lambda_m$. Donc $\lambda_m=0$, ce qui contredit le choix de $m$.

Ainsi tous les $\lambda_k$ sont nuls : la famille est libre, et c'est une base de $\mathcal{P}_n$ puisqu'elle a $n+1$ éléments.

**Remarque.** Les polynômes de Bernstein $\binom{n}{k}x^k(1-x)^{n-k}$ forment donc aussi une base : on multiplie chaque vecteur par un scalaire non nul. À l'étape « Polynômes », la même preuve s'écrit dans $\mathbb{R}_n[X]$ en simplifiant par $X^m$ (intégrité de $\mathbb{R}[X]$).

## Erreurs fréquentes
- Évaluer en $0$ et en $1$ seulement : on obtient $\lambda_0=0$ et $\lambda_n=0$, et l'on reste bloqué pour les autres coefficients.
- Utiliser l'argument des degrés distincts : ici tous les $P_k$ ont le même degré $n$.
- Évaluer directement en $0$ après avoir divisé par $x^m$, sans dire que l'égalité n'a lieu que pour $x\neq 0$ : c'est la continuité qui permet de conclure.
