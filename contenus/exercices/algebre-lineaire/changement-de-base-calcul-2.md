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
Dans l'espace $\mathcal{P}_2$ (fonctions polynomiales réelles de degré au plus $2$), soient $\mathcal{B}=(1,x,x^2)$ et $\mathcal{B}'=\big(1,\ x-1,\ (x-1)^2\big)$ (fonctions de la variable $x$).
1. Écris la matrice de passage $P$ de $\mathcal{B}$ à $\mathcal{B}'$.
2. Donne les coordonnées de $q:x\mapsto x^2+x+1$ dans $\mathcal{B}'$, et vérifie avec la relation $X=PX'$.

## Indices
1. Les colonnes de $P$ sont les coordonnées de $1$, $x-1$, $(x-1)^2=1-2x+x^2$ dans $\mathcal{B}$.
2. Pour les coordonnées, vérifie que $q(x)=q(1)+q'(1)(x-1)+\frac{q''(1)}{2}(x-1)^2$, ou écris $x=(x-1)+1$.

## Étape clé
Les coordonnées de $q$ dans $\mathcal{B}'$ sont $q(1)$, $q'(1)$, $\frac{q''(1)}{2}$.

## Corrigé
**1.**
$$
P=\begin{pmatrix}1&-1&1\\0&1&-2\\0&0&1\end{pmatrix}.
$$
**2.** $q(1)=3$, $q'(x)=2x+1$ donc $q'(1)=3$, $q''=2$ donc $\frac{q''(1)}{2}=1$. On vérifie en développant que $q(x)=3+3(x-1)+(x-1)^2$ ; ses coordonnées dans $\mathcal{B}'$ sont $X'=(3,3,1)$.

**Vérification.** $PX'=\begin{pmatrix}3-3+1\\3-2\\1\end{pmatrix}=\begin{pmatrix}1\\1\\1\end{pmatrix}$, qui sont bien les coordonnées de $q$ dans $\mathcal{B}$.

## Erreurs fréquentes
- Ranger les coordonnées des nouveaux vecteurs en lignes : on obtient $P^{\top}$.
- Calculer $PX$ pour obtenir les nouvelles coordonnées : il faut $P^{-1}X$.
