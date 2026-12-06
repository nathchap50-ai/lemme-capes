---
id: graphes-et-matrices-calcul-2
type: calcul
titre: "Évolution d'un graphe probabiliste"
notions: [graphes-et-matrices]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [adjacence-transition]
reponse: '\pi_m=(0{,}8\ ;\ 0{,}2)+0{,}2\times 0{,}5^m\,(1\ ;\ -1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Un système passe chaque jour de l'état $A$ à l'état $B$ avec probabilité $0{,}1$, et de $B$ à $A$ avec probabilité $0{,}4$. On note $\pi_m=(a_m\ ;\ b_m)$ la loi au jour $m$, avec $\pi_0=(1\ ;\ 0)$.
1. Écris la matrice de transition $P$ et calcule $\pi_1$ et $\pi_2$.
2. Montre que $a_{m+1}=0{,}5\,a_m+0{,}4$, puis exprime $\pi_m$ en fonction de $m$ et donne sa limite.

## Indices
1. Les lignes de $P$ ont pour somme $1$.
2. Utilise $b_m=1-a_m$.
3. La suite $(a_m)$ est arithmético-géométrique : cherche son point fixe.

## Étape clé
Se ramener à une suite numérique grâce à $a_m+b_m=1$.

## Corrigé
**1.** $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$. $\pi_1=\pi_0P=(0{,}9\ ;\ 0{,}1)$ et $\pi_2=\pi_1P=(0{,}81+0{,}04\ ;\ 0{,}09+0{,}06)=(0{,}85\ ;\ 0{,}15)$.

**2.** $a_{m+1}=0{,}9\,a_m+0{,}4\,b_m=0{,}9\,a_m+0{,}4(1-a_m)=0{,}5\,a_m+0{,}4$. Le point fixe est $\ell=0{,}8$ ($\ell=0{,}5\ell+0{,}4$), et $a_{m+1}-0{,}8=0{,}5(a_m-0{,}8)$. Donc $a_m=0{,}8+0{,}2\times 0{,}5^m$ et $b_m=0{,}2-0{,}2\times 0{,}5^m$, soit
$$
\pi_m=(0{,}8\ ;\ 0{,}2)+0{,}2\times 0{,}5^m\,(1\ ;\ -1).
$$
Contrôles : $m=1$ donne $(0{,}9\ ;\ 0{,}1)$, $m=2$ donne $(0{,}85\ ;\ 0{,}15)$. Comme $0{,}5^m\to 0$, $\pi_m\to(0{,}8\ ;\ 0{,}2)$, l'état stable.

## Erreurs fréquentes
- Écrire $\pi_{m+1}=P\pi_m$ avec un vecteur ligne : avec la convention ligne, on multiplie à droite.
