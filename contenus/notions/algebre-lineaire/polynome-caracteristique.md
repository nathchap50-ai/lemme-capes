---
id: polynome-caracteristique
titre: "Polynôme caractéristique"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[elements-propres]]", "[[calcul-determinants]]", "[[racines-multiplicite]]"]
ouvre_sur: ["[[diagonalisation]]", "[[polynomes-endomorphisme]]"]
voir_aussi: ["[[trace]]", "[[racines-multiplicite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le **polynôme caractéristique** de $A\in\mathcal{M}_n(\mathbb{K})$ est $\chi_A=\det(XI_n-A)$. Celui d'un endomorphisme $f$ d'un espace de dimension finie $n$ est le polynôme caractéristique de sa matrice dans n'importe quelle base ; il ne dépend pas de la base, car deux matrices semblables ont même polynôme caractéristique. Certains ouvrages utilisent $\det(A-XI_n)=(-1)^n\chi_A$ ; les racines sont les mêmes.

## Énoncé

- $\chi_A$ est unitaire de degré $n$ et $\chi_A=X^n-(\operatorname{tr} A)\,X^{n-1}+\dots+(-1)^n\det A$. En taille $2$ : $\chi_A=X^2-(\operatorname{tr} A)X+\det A$.
- Les valeurs propres de $A$ dans $\mathbb{K}$ sont exactement les racines de $\chi_A$ dans $\mathbb{K}$.
- **Multiplicité.** On note $m(\lambda)$ la multiplicité de la valeur propre $\lambda$ comme racine de $\chi_A$. Alors $1\leq\dim E_\lambda\leq m(\lambda)$.
- Sur $\mathbb{C}$, $\chi_A$ est toujours scindé ([[theoreme-dalembert-gauss]]) : $\chi_A=\prod_{k}(X-\lambda_k)^{m(\lambda_k)}$, avec $\sum_k m(\lambda_k)=n$, $\operatorname{tr} A=\sum_k m(\lambda_k)\lambda_k$ et $\det A=\prod_k\lambda_k^{m(\lambda_k)}$.
- Si $A$ est triangulaire, $\chi_A=\prod_{i=1}^{n}(X-a_{ii})$.

## Exemples et contre-exemples

- $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ : $\chi_T=(X-1)^2$, donc $m(1)=2$, mais $E_1=\operatorname{Vect}\big((1,0)\big)$ est de dimension $1$.
- $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ : $\chi=X^2+1$, sans racine réelle, de racines $\pm i$ dans $\mathbb{C}$.
- $I_2$ et $T$ ont le même polynôme caractéristique sans être semblables : $\chi_A$ ne caractérise pas la classe de similitude ([[matrices-equivalentes-semblables]]).

## Erreurs classiques

- Confondre la multiplicité $m(\lambda)$ et la dimension du sous-espace propre $\dim E_\lambda$.
- Mélanger les conventions $\det(XI_n-A)$ et $\det(A-XI_n)$ dans un même calcul, d'où des erreurs de signe.
- Développer $\chi_A$ entièrement avant de chercher les racines, alors que des opérations sur les lignes ou les colonnes permettent souvent de factoriser directement.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; outil de base de la [[diagonalisation]] et du théorème de Cayley-Hamilton ([[polynomes-endomorphisme]]).
