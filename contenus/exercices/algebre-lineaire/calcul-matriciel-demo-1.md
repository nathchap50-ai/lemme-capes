---
id: calcul-matriciel-demo-1
type: demonstration
titre: "Les matrices qui commutent avec toutes les autres"
notions: [calcul-matriciel]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=(a_{kl})\in\mathcal{M}_n(\mathbb{K})$ telle que $AM=MA$ pour toute $M\in\mathcal{M}_n(\mathbb{K})$. Montre qu'il existe $\lambda\in\mathbb{K}$ tel que $A=\lambda I_n$.

## Indices
1. Il suffit d'utiliser $AE_{ij}=E_{ij}A$ pour toutes les matrices élémentaires.
2. Calcule $AE_{ij}$ : quelle colonne est non nulle ? Calcule $E_{ij}A$ : quelle ligne est non nulle ?
3. Compare les coefficients en position $(i,j)$ et ailleurs.

## Étape clé
$AE_{ij}$ a pour seule colonne non nulle la $j$-ième, égale à la $i$-ième colonne de $A$ ; $E_{ij}A$ a pour seule ligne non nulle la $i$-ième, égale à la $j$-ième ligne de $A$.

## Corrigé
Fixons $i,j\in\llbracket 1,n\rrbracket$. On a $(AE_{ij})_{kl}=\sum_m a_{km}(E_{ij})_{ml}=a_{ki}\delta_{jl}$ et $(E_{ij}A)_{kl}=\delta_{ki}a_{jl}$. L'égalité $AE_{ij}=E_{ij}A$ donne, pour tous $k,l$ :
$$
a_{ki}\,\delta_{jl}=\delta_{ki}\,a_{jl}.
$$
- Avec $l=j$ et $k\neq i$ : $a_{ki}=0$. Les coefficients hors diagonale de la colonne $i$ sont nuls ; comme $i$ est quelconque, $A$ est diagonale.
- Avec $k=i$ et $l=j$ : $a_{ii}=a_{jj}$. Tous les coefficients diagonaux sont égaux.

Donc $A=\lambda I_n$ avec $\lambda=a_{11}$. Réciproquement, $\lambda I_n$ commute avec toute matrice.

## Erreurs fréquentes
- N'utiliser que des matrices diagonales $M$ : elles permettent de montrer que $A$ est diagonale (si les coefficients diagonaux de $M$ sont distincts), mais pas que ses coefficients diagonaux sont égaux.
