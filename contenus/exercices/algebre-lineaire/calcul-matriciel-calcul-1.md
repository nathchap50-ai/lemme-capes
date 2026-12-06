---
id: calcul-matriciel-calcul-1
type: calcul
titre: "Puissances d'une matrice triangulaire stricte"
notions: [calcul-matriciel]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [produit-nul-facteur-nul]
reponse: 'A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix},\ A^3=0'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$. Calcule $A^2$ et $A^3$. Que peux-tu dire de $A^k$ pour $k\geq 3$ ?

## Indices
1. Écris $A=E_{12}+E_{13}+E_{23}$ et utilise $E_{ij}E_{kl}=\delta_{jk}E_{il}$.
2. Ou calcule directement ligne par colonne.

## Étape clé
Dans $A^2=(E_{12}+E_{13}+E_{23})^2$, un seul produit est non nul : $E_{12}E_{23}=E_{13}$.

## Corrigé
Avec $A=E_{12}+E_{13}+E_{23}$, les produits $E_{ij}E_{kl}$ ne sont non nuls que si $j=k$. Parmi les neuf produits, seul $E_{12}E_{23}=E_{13}$ convient. Donc
$$
A^2=E_{13}=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}.
$$
Puis $A^3=A^2A=E_{13}(E_{12}+E_{13}+E_{23})=0$, car aucun $E_{3l}$ n'apparaît dans $A$. Ainsi $A^k=A^3A^{k-3}=0$ pour tout $k\geq 3$.

Vérification directe du coefficient $(1,3)$ de $A^2$ : $\sum_k a_{1k}a_{k3}=0\cdot 1+1\cdot 1+1\cdot 0=1$.

$A$ est non nulle et $A^3=0$ : $A$ est nilpotente, ce qui n'arrive pas pour un réel.

## Erreurs fréquentes
- Élever chaque coefficient au carré : on obtiendrait $A^2=A$.
