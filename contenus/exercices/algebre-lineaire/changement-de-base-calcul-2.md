---
id: changement-de-base-calcul-2
type: calcul
titre: "Coordonnées dans la base de Taylor en 1"
notions: [changement-de-base]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [coordonnees-sens-passage]
reponse: '(3,3,1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}_2[X]$, soient $\mathcal{B}=(1,X,X^2)$ et $\mathcal{B}'=\big(1,\ X-1,\ (X-1)^2\big)$.
1. Écris la matrice de passage $P$ de $\mathcal{B}$ à $\mathcal{B}'$.
2. Donne les coordonnées de $Q=X^2+X+1$ dans $\mathcal{B}'$, et vérifie avec la relation $X=PX'$.

## Indices
1. Les colonnes de $P$ sont les coordonnées de $1$, $X-1$, $(X-1)^2=1-2X+X^2$ dans $\mathcal{B}$.
2. Pour les coordonnées, utilise la formule de Taylor en $1$ : $Q=Q(1)+Q'(1)(X-1)+\frac{Q''(1)}{2}(X-1)^2$.

## Étape clé
Les coordonnées de $Q$ dans $\mathcal{B}'$ sont $Q(1)$, $Q'(1)$, $\frac{Q''(1)}{2}$.

## Corrigé
**1.**
$$
P=\begin{pmatrix}1&-1&1\\0&1&-2\\0&0&1\end{pmatrix}.
$$
**2.** $Q(1)=3$, $Q'=2X+1$ donc $Q'(1)=3$, $Q''=2$ donc $\frac{Q''(1)}{2}=1$. Ainsi $Q=3+3(X-1)+(X-1)^2$ et ses coordonnées dans $\mathcal{B}'$ sont $X'=(3,3,1)$.

**Vérification.** $PX'=\begin{pmatrix}3-3+1\\3-2\\1\end{pmatrix}=\begin{pmatrix}1\\1\\1\end{pmatrix}$, qui sont bien les coordonnées de $Q=1+X+X^2$ dans $\mathcal{B}$.

## Erreurs fréquentes
- Ranger les coordonnées des nouveaux vecteurs en lignes : on obtient $P^{\top}$.
- Calculer $PX$ pour obtenir les nouvelles coordonnées : il faut $P^{-1}X$.
