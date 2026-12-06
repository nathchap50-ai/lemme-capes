---
id: determinant
titre: "Déterminant d'une matrice carrée"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[matrices-inversibles]]", "[[groupe-symetrique]]"]
ouvre_sur: ["[[calcul-determinants]]", "[[determinant-endomorphisme]]", "[[elements-propres]]"]
voir_aussi: ["[[determinant-endomorphisme]]", "[[matrices-inversibles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le **déterminant** de $A=(a_{ij})\in\mathcal{M}_n(\mathbb{K})$ est
$$
\det A=\sum_{\sigma\in\mathfrak{S}_n}\varepsilon(\sigma)\prod_{j=1}^{n}a_{\sigma(j)\,j},
$$
où $\varepsilon(\sigma)$ est la signature de la permutation $\sigma$ ([[groupe-symetrique]]). C'est l'unique application de $\mathcal{M}_n(\mathbb{K})$ dans $\mathbb{K}$ qui est linéaire par rapport à chaque colonne, alternée (nulle dès que deux colonnes sont égales) et qui vaut $1$ en $I_n$.

## Énoncé

- $\det(AB)=\det A\,\det B$ et $\det(A^{\top})=\det A$.
- $A$ est inversible si et seulement si $\det A\neq 0$, et alors $\det(A^{-1})=\dfrac{1}{\det A}$.
- Pour $\lambda\in\mathbb{K}$ : $\det(\lambda A)=\lambda^n\det A$.
- Opérations sur les colonnes (ou les lignes) : échanger deux colonnes change le signe ; multiplier une colonne par $\lambda$ multiplie le déterminant par $\lambda$ ; ajouter à une colonne une combinaison linéaire des **autres** ne le change pas.
- Le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.
- En taille $2$ : $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.

## Exemples et contre-exemples

- $\det(2I_3)=2^3=8$ et non $2$.
- $\det(I_2+I_2)=4$ alors que $\det I_2+\det I_2=2$ : le déterminant n'est pas additif.
- Si les colonnes sont liées, par exemple $C_3=C_1+C_2$, alors $\det A=0$.

## Erreurs classiques

- Écrire $\det(A+B)=\det A+\det B$ ou $\det(\lambda A)=\lambda\det A$.
- Parler du déterminant d'une matrice non carrée.
- Remplacer $L_i$ par $\alpha L_i+\beta L_j$ sans tenir compte du facteur $\alpha$.

## À l'oral

Au lycée, le déterminant de deux vecteurs du plan sert de critère de colinéarité (leçons 18 et 22). Notion mise en jeu à l'oral bac+3 ; méthodes de calcul dans [[calcul-determinants]].
