---
id: isometries-vectorielles-calcul-1
type: calcul
titre: "Compléter une matrice orthogonale, en dimension 2 puis 3"
notions: [isometries-vectorielles]
utilise: [orientation-produit-vectoriel]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [colonnes-orthogonales-donc-orthogonale]
reponse: 'a=\frac{3}{5}\text{ ; }C_3=\pm\frac13(-2,2,-1)'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Détermine le réel $a$ pour lequel la matrice $M=\begin{pmatrix}a&-\frac45\\\frac45&\frac35\end{pmatrix}$ est orthogonale, puis identifie l'isométrie correspondante.
2. On cherche les matrices orthogonales $A\in O_3(\mathbb{R})$ dont les deux premières colonnes sont $C_1=\frac13(1,2,2)$ et $C_2=\frac13(2,1,-2)$. Détermine toutes les troisièmes colonnes possibles et, pour chacune, le déterminant de $A$.

## Indices
1. Les colonnes doivent être unitaires et orthogonales.
2. Une seule des deux conditions suffit-elle à fixer $a$ ?
3. Pour la question 2, $C_3$ doit être unitaire et orthogonale à $C_1$ et $C_2$ : pense au produit vectoriel $C_1\wedge C_2$.

## Étape clé
L'orthogonalité des colonnes donne $-\frac45a+\frac{12}{25}=0$.

## Corrigé
**1.** La deuxième colonne est unitaire : $\frac{16}{25}+\frac{9}{25}=1$. L'orthogonalité des colonnes impose $-\frac45a+\frac45\times\frac35=0$, soit $a=\frac35$. Alors la première colonne $\left(\frac35,\frac45\right)$ est unitaire. Donc $M$ est orthogonale si et seulement si $a=\frac35$.

(La seule condition de norme sur la première colonne donnerait $a=\pm\frac35$ ; $a=-\frac35$ ne rend pas les colonnes orthogonales.)

Pour $a=\frac35$, $\det M=\frac{9}{25}+\frac{16}{25}=1$ : c'est la rotation $R_\theta$ avec $\cos\theta=\frac35$ et $\sin\theta=\frac45$.

**2.** $C_1$ et $C_2$ sont unitaires ($\frac{1+4+4}{9}=1$) et orthogonales ($\frac{2+2-4}{9}=0$). La troisième colonne doit être unitaire et orthogonale au plan $\mathrm{Vect}(C_1,C_2)$, donc appartenir à la droite $\mathrm{Vect}(C_1,C_2)^\perp=\mathbb{R}\,(C_1\wedge C_2)$, avec
$$
C_1\wedge C_2=\frac19\big(2\times(-2)-2\times 1,\ 2\times 2-1\times(-2),\ 1\times 1-2\times 2\big)=\frac19(-6,6,-3)=\frac13(-2,2,-1).
$$
Ce vecteur est unitaire ($\|C_1\wedge C_2\|=\|C_1\|\,\|C_2\|\sin\frac\pi2=1$), donc $C_3=\pm C_1\wedge C_2$ : deux solutions exactement.
- $C_3=C_1\wedge C_2$ : $\det A=[C_1,C_2,C_1\wedge C_2]=\|C_1\wedge C_2\|^2=1$, $A$ est une rotation.
- $C_3=-C_1\wedge C_2=\frac13(2,-2,1)$ : $\det A=-1$. On obtient la matrice symétrique $\frac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$, de trace $1$ : c'est une réflexion.

## Erreurs fréquentes
- Garder les deux valeurs $\pm\frac35$ sans vérifier l'orthogonalité des colonnes.
- Vérifier seulement que $\det M=\pm 1$.
