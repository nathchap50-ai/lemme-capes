---
id: bases-orthonormees-demo-1
type: demonstration
titre: "Une famille orthogonale de vecteurs non nuls est libre"
notions: [bases-orthonormees]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: [famille-orthogonale-toujours-libre]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_1,\dots,u_n)$ une famille orthogonale de vecteurs **non nuls** d'un espace préhilbertien réel. Démontre qu'elle est libre.

## Indices
1. Pars d'une combinaison linéaire nulle $\sum\lambda_iu_i=0$.
2. Fais-en le produit scalaire avec $u_j$.

## Étape clé
$\left\langle\sum_i\lambda_iu_i,u_j\right\rangle=\lambda_j\|u_j\|^2$.

## Corrigé
Soient $\lambda_1,\dots,\lambda_n$ réels tels que $\sum_{i=1}^n\lambda_iu_i=0$. Pour $j\in\llbracket 1,n\rrbracket$, par linéarité à gauche et orthogonalité :
$$
0=\left\langle\sum_{i=1}^n\lambda_iu_i,u_j\right\rangle=\sum_{i=1}^n\lambda_i\langle u_i,u_j\rangle=\lambda_j\|u_j\|^2.
$$
Comme $u_j\neq 0$, $\|u_j\|^2>0$ (caractère défini), donc $\lambda_j=0$. Ceci valant pour tout $j$, la famille est libre.

L'hypothèse « non nuls » est indispensable : $(u_1,0)$ est orthogonale et liée.

## Erreurs fréquentes
- Oublier de dire où sert l'hypothèse $u_j\neq 0$.
- Se limiter au cas de deux vecteurs.
