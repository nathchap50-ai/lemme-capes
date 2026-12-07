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
Soit $\mathcal{P}_2$ (fonctions polynomiales réelles de degré au plus $2$) et $f:\mathcal{P}_2\to\mathbb{R}^3$, $p\mapsto\big(p(0),p(1),p(2)\big)$.
1. Donne la matrice $A$ de $f$ dans la base $(1,x,x^2)$ au départ et la base canonique à l'arrivée.
2. Montre que $f$ est un isomorphisme.
3. Utilise $A$ pour trouver l'image de $p:x\mapsto 3-x+2x^2$.

## Indices
1. Calcule $f(1)$, $f(x)$, $f(x^2)$ (images des fonctions de base).
2. Pour la question 2, montre que $A$ est inversible par le pivot, ou que $\operatorname{Ker} f=\{0\}$.

## Étape clé
Les colonnes sont les valeurs de $1$, $x$, $x^2$ en $0$, $1$, $2$.

## Corrigé
**1.** $f(1)=(1,1,1)$, $f(x)=(0,1,2)$, $f(x^2)=(0,1,4)$, d'où
$$
A=\begin{pmatrix}1&0&0\\1&1&1\\1&2&4\end{pmatrix}.
$$
**2.** $AX=0$ s'écrit $a=0$, $a+b+c=0$, $a+2b+4c=0$, d'où $b+c=0$ et $2b+4c=0$, puis $c=0$ et $b=0$ : le système homogène n'a que la solution nulle, $A$ est inversible et $f$ est un isomorphisme. (Sans calcul : une fonction polynomiale de degré au plus $2$ qui s'annule en trois points est nulle, donc $\operatorname{Ker} f=\{0\}$, et $\dim\mathcal{P}_2=\dim\mathbb{R}^3$.)

**3.** Les coordonnées de $p$ sont $(3,-1,2)$ et
$$
A\begin{pmatrix}3\\-1\\2\end{pmatrix}=\begin{pmatrix}3\\3-1+2\\3-2+8\end{pmatrix}=\begin{pmatrix}3\\4\\9\end{pmatrix}.
$$
Vérification directe : $p(0)=3$, $p(1)=3-1+2=4$, $p(2)=3-2+8=9$.

## Erreurs fréquentes
- Ranger $f(1)$, $f(x)$, $f(x^2)$ en lignes.
