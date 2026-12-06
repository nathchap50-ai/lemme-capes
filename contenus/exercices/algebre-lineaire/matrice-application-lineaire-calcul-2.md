---
id: matrice-application-lineaire-calcul-2
type: calcul
titre: "Évaluation en trois points"
notions: [matrice-application-lineaire]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [lignes-colonnes-matrice]
reponse: '\begin{pmatrix}1&0&0\\1&1&1\\1&2&4\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f:\mathbb{R}_2[X]\to\mathbb{R}^3$, $P\mapsto\big(P(0),P(1),P(2)\big)$.
1. Donne la matrice $A$ de $f$ dans la base $(1,X,X^2)$ au départ et la base canonique à l'arrivée.
2. Montre que $f$ est un isomorphisme.
3. Utilise $A$ pour trouver l'image de $P=3-X+2X^2$.

## Indices
1. Calcule $f(1)$, $f(X)$, $f(X^2)$.
2. Pour la question 2, calcule $\det A$, ou montre que $\operatorname{Ker} f=\{0\}$.

## Étape clé
Les colonnes sont les valeurs de $1$, $X$, $X^2$ en $0$, $1$, $2$.

## Corrigé
**1.** $f(1)=(1,1,1)$, $f(X)=(0,1,2)$, $f(X^2)=(0,1,4)$, d'où
$$
A=\begin{pmatrix}1&0&0\\1&1&1\\1&2&4\end{pmatrix}.
$$
**2.** En développant selon la première ligne, $\det A=1\cdot(4-2)=2\neq 0$ : $A$ est inversible et $f$ est un isomorphisme. (Sans calcul : un polynôme de degré au plus $2$ qui s'annule en trois points est nul, donc $\operatorname{Ker} f=\{0\}$, et $\dim\mathbb{R}_2[X]=\dim\mathbb{R}^3$.)

**3.** Les coordonnées de $P$ sont $(3,-1,2)$ et
$$
A\begin{pmatrix}3\\-1\\2\end{pmatrix}=\begin{pmatrix}3\\3-1+2\\3-2+8\end{pmatrix}=\begin{pmatrix}3\\4\\9\end{pmatrix}.
$$
Vérification directe : $P(0)=3$, $P(1)=3-1+2=4$, $P(2)=3-2+8=9$.

## Erreurs fréquentes
- Ranger $f(1)$, $f(X)$, $f(X^2)$ en lignes.
