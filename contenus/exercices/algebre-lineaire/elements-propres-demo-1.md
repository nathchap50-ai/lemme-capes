---
id: elements-propres-demo-1
type: demonstration
titre: "Liberté des vecteurs propres"
notions: [elements-propres]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f\in\mathcal{L}(E)$, et $x_1,\dots,x_p$ des vecteurs propres de $f$ associés à des valeurs propres $\lambda_1,\dots,\lambda_p$ deux à deux distinctes. Montre que $(x_1,\dots,x_p)$ est libre.

## Indices
1. Raisonne par récurrence sur $p$.
2. Pars de $\sum_{k=1}^{p}\alpha_kx_k=0$, applique $f$, et retranche $\lambda_p$ fois la relation de départ.
3. Le terme en $x_p$ disparaît : applique l'hypothèse de récurrence.

## Étape clé
Former $f\big(\sum\alpha_kx_k\big)-\lambda_p\sum\alpha_kx_k=\sum_{k<p}\alpha_k(\lambda_k-\lambda_p)x_k$, où $\lambda_k-\lambda_p\neq 0$.

## Corrigé
Récurrence sur $p\geq 1$. Pour $p=1$, $x_1\neq 0$ (c'est un vecteur propre), donc $(x_1)$ est libre.

Supposons le résultat vrai pour $p-1$ vecteurs, et soit $\sum_{k=1}^{p}\alpha_kx_k=0$. En appliquant $f$ : $\sum_{k=1}^{p}\alpha_k\lambda_kx_k=0$. En retranchant $\lambda_p$ fois la première relation :
$$
\sum_{k=1}^{p-1}\alpha_k(\lambda_k-\lambda_p)x_k=0.
$$
Par hypothèse de récurrence, $(x_1,\dots,x_{p-1})$ est libre, donc $\alpha_k(\lambda_k-\lambda_p)=0$ pour $k<p$. Comme les valeurs propres sont distinctes, $\lambda_k-\lambda_p\neq 0$, d'où $\alpha_k=0$ pour $k<p$. Il reste $\alpha_px_p=0$ avec $x_p\neq 0$, donc $\alpha_p=0$.

**Conséquence.** En dimension $n$, un endomorphisme a au plus $n$ valeurs propres.

## Erreurs fréquentes
- Oublier que l'on utilise $x_p\neq 0$ à la fin.
- Appliquer $f$ sans retrancher $\lambda_p$ fois la relation : on obtient une seconde relation sans conclusion.
