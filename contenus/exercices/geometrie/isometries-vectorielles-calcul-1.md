---
id: isometries-vectorielles-calcul-1
type: calcul
titre: "Compléter une matrice orthogonale"
notions: [isometries-vectorielles]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [colonnes-orthogonales-donc-orthogonale]
reponse: 'a=\frac{3}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le réel $a$ pour lequel la matrice $M=\begin{pmatrix}a&-\frac45\\\frac45&\frac35\end{pmatrix}$ est orthogonale, puis identifie l'isométrie correspondante.

## Indices
1. Les colonnes doivent être unitaires et orthogonales.
2. Une seule des deux conditions suffit-elle à fixer $a$ ?

## Étape clé
L'orthogonalité des colonnes donne $-\frac45a+\frac{12}{25}=0$.

## Corrigé
La deuxième colonne est unitaire : $\frac{16}{25}+\frac{9}{25}=1$. L'orthogonalité des colonnes impose $-\frac45a+\frac45\times\frac35=0$, soit $a=\frac35$. Alors la première colonne $\left(\frac35,\frac45\right)$ est unitaire. Donc $M$ est orthogonale si et seulement si $a=\frac35$.

(La seule condition de norme sur la première colonne donnerait $a=\pm\frac35$ ; $a=-\frac35$ ne rend pas les colonnes orthogonales.)

Pour $a=\frac35$, $\det M=\frac{9}{25}+\frac{16}{25}=1$ : c'est la rotation $R_\theta$ avec $\cos\theta=\frac35$ et $\sin\theta=\frac45$.

## Erreurs fréquentes
- Garder les deux valeurs $\pm\frac35$ sans vérifier l'orthogonalité des colonnes.
- Vérifier seulement que $\det M=\pm 1$.
