---
id: calcul-determinants-calcul-1
type: calcul
titre: "a sur la diagonale, b ailleurs"
notions: [calcul-determinants]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\big(a+(n-1)b\big)(a-b)^{n-1}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\geq 2$, $a,b\in\mathbb{K}$, et $M_n$ la matrice de taille $n$ dont les coefficients diagonaux valent $a$ et tous les autres $b$. Calcule $\det M_n$.

## Indices
1. Que vaut la somme des coefficients de chaque ligne ?
2. Ajoute toutes les colonnes à la première, puis mets en facteur.
3. Soustrais ensuite la première ligne à chacune des autres.

## Étape clé
Après $C_1\leftarrow C_1+C_2+\dots+C_n$, la première colonne est constante égale à $a+(n-1)b$.

## Corrigé
L'opération $C_1\leftarrow C_1+\dots+C_n$ ne change pas le déterminant. Chaque ligne contient un $a$ et $n-1$ fois $b$, donc la nouvelle première colonne est constante, égale à $a+(n-1)b$. On factorise :
$$
\det M_n=\big(a+(n-1)b\big)\det\begin{pmatrix}1&b&\cdots&b\\1&a&\cdots&b\\\vdots&&\ddots&\vdots\\1&b&\cdots&a\end{pmatrix}.
$$
Pour $i\geq 2$, $L_i\leftarrow L_i-L_1$ donne la ligne $(0,\dots,0,a-b,0,\dots,0)$, avec $a-b$ en position $i$. La matrice devient triangulaire supérieure de diagonale $1,a-b,\dots,a-b$. Donc
$$
\det M_n=\big(a+(n-1)b\big)(a-b)^{n-1}.
$$
**Contrôles.** $n=2$ : $a^2-b^2=(a+b)(a-b)$. $a=b$ : toutes les colonnes sont égales, le déterminant est nul. $b=0$ : on retrouve $a^n$.

## Erreurs fréquentes
- Développer directement selon une ligne : on obtient une récurrence sur $n$ bien plus lourde.
- Écrire l'exposant $n$ au lieu de $n-1$ : le contrôle $b=0$ le détecte.
