---
id: calcul-matriciel
titre: "Calcul matriciel"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[systemes-lineaires]]"]
ouvre_sur: ["[[matrices-inversibles]]", "[[transposition]]", "[[matrice-application-lineaire]]", "[[graphes-et-matrices]]"]
voir_aussi: ["[[puissances-matrices]]"]
origine: lemme
relecture: a-relire
---

## Définition

$\mathcal{M}_{n,p}(\mathbb{K})$ désigne l'ensemble des matrices à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$ ($\mathbb{R}$ ou $\mathbb{C}$), muni de l'addition et de la multiplication par un scalaire coefficient par coefficient. On note $\mathcal{M}_n(\mathbb{K})=\mathcal{M}_{n,n}(\mathbb{K})$, $I_n$ la matrice identité et $E_{ij}$ la **matrice élémentaire** dont le seul coefficient non nul est un $1$ en position $(i,j)$ ; toute matrice s'écrit $A=\sum_{i,j}a_{ij}E_{ij}$. Pour $A=(a_{ik})\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B=(b_{kj})\in\mathcal{M}_{p,q}(\mathbb{K})$, le **produit** $AB\in\mathcal{M}_{n,q}(\mathbb{K})$ est défini par
$$
(AB)_{ij}=\sum_{k=1}^{p}a_{ik}\,b_{kj}.
$$
Il n'est défini que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$.

## Énoncé

- Le produit est associatif, distributif par rapport à l'addition, et $I_nA=AI_p=A$ pour $A\in\mathcal{M}_{n,p}(\mathbb{K})$. Dans $\mathcal{M}_n(\mathbb{K})$, le produit est **non commutatif** dès que $n\geq 2$ (on dira plus tard que $\mathcal{M}_n(\mathbb{K})$ est un anneau non commutatif, voir [[anneaux-corps]]).
- La $j$-ième colonne de $AB$ est $A$ fois la $j$-ième colonne de $B$ ; $AX$ est la combinaison linéaire des colonnes de $A$ de coefficients les composantes de $X$.
- **Binôme de Newton** : si $AB=BA$, alors $(A+B)^m=\sum_{k=0}^{m}\binom{m}{k}A^kB^{m-k}$ pour tout $m\in\mathbb{N}$.
- Matrices élémentaires : $E_{ij}E_{kl}=\delta_{jk}E_{il}$, où $\delta_{jk}$ vaut $1$ si $j=k$ et $0$ sinon (symbole de Kronecker).

## Exemples et contre-exemples

Avec $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ : $AB=B$ mais $BA=0$. Le produit n'est pas commutatif et admet des diviseurs de zéro. De plus $B^2=0$ avec $B\neq 0$ ($B$ est nilpotente).

## Erreurs classiques

- Développer $(A+B)^2=A^2+2AB+B^2$ sans savoir que $AB=BA$ ; en général $(A+B)^2=A^2+AB+BA+B^2$.
- Conclure $A=0$ ou $B=0$ de $AB=0$, ou simplifier $AC=BC$ en $A=B$ sans que $C$ soit inversible.
- Multiplier des matrices de formats incompatibles, ou calculer coefficient par coefficient comme pour l'addition.

## À l'oral

Au lycée, les matrices apparaissent en terminale (option mathématiques expertes), avec les graphes et les suites. Leçon bac+5 : 26 (modélisation par graphes, matrices).
