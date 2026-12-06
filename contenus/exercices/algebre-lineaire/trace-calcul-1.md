---
id: trace-calcul-1
type: calcul
titre: "Trace de la multiplication à gauche"
notions: [trace]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
reponse: '2\operatorname{tr}A'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\mathcal{M}_2(\mathbb{K})$ et $\varphi:\mathcal{M}_2(\mathbb{K})\to\mathcal{M}_2(\mathbb{K})$, $M\mapsto AM$. Vérifie que $\varphi$ est un endomorphisme et calcule sa trace.

## Indices
1. Travaille dans la base $(E_{11},E_{12},E_{21},E_{22})$.
2. $AE_{ij}$ place la colonne $i$ de $A$ en colonne $j$.
3. Seule la coordonnée de $AE_{ij}$ sur $E_{ij}$ compte pour la trace.

## Étape clé
La coordonnée de $AE_{ij}$ sur $E_{ij}$ est $a_{ii}$.

## Corrigé
$\varphi(\lambda M+N)=\lambda AM+AN$ : $\varphi$ est linéaire. Dans la base $(E_{11},E_{12},E_{21},E_{22})$ :
- $AE_{11}=aE_{11}+cE_{21}$ ;
- $AE_{12}=aE_{12}+cE_{22}$ ;
- $AE_{21}=bE_{11}+dE_{21}$ ;
- $AE_{22}=bE_{12}+dE_{22}$.

Les coefficients diagonaux de la matrice de $\varphi$ sont donc $a,a,d,d$, et $\operatorname{tr}\varphi=2(a+d)=2\operatorname{tr}A$.

## Erreurs fréquentes
- Confondre $\operatorname{tr}\varphi$ (trace d'un endomorphisme d'un espace de dimension $4$) et $\operatorname{tr}A$.
- Se tromper dans $AE_{21}$ : c'est la colonne $2$ de $A$, $(b,d)$, placée en colonne $1$.
