---
id: esperance-calcul-1
type: calcul
titre: "Un jeu de dé : équité et stratégie de relance"
notions: [esperance]
utilise: [probabilites-totales]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'E(G)=\frac56\text{ ; }R=\{1,2,3\},\ E(G_R)=\frac{11}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance un dé équilibré. On gagne $10$ euros si l'on obtient $6$, $2$ euros si l'on obtient $4$ ou $5$, et l'on perd $3$ euros sinon. Soit $G$ le gain algébrique. Calcule $E(G)$. Le jeu est-il favorable au joueur ? Quelle mise d'entrée le rendrait équitable ?

On change la règle (sans mise) : après le premier lancer, le joueur peut relancer une fois le dé ; c'est alors le second résultat qui fixe le gain. Il choisit à l'avance l'ensemble $R$ des résultats du premier lancer après lesquels il relance. Exprime l'espérance du gain final $G_R$ en fonction de $R$, puis détermine le meilleur choix de $R$ et l'espérance correspondante.

## Indices
1. $G$ prend les valeurs $10$, $2$ et $-3$.
2. Donne la loi de $G$ avant de calculer l'espérance.
3. Une mise $m$ transforme le gain en $G-m$.
4. Pour la règle avec relance, décompose selon le résultat du premier lancer (probabilités totales) : après une relance, le gain suit la loi de $G$.

## Étape clé
Écrire la loi de $G$ correctement : $P(G=2)=\frac26$ et $P(G=-3)=\frac36$.

## Corrigé
Loi de $G$ : $P(G=10)=\frac16$, $P(G=2)=\frac26$, $P(G=-3)=\frac36$ (somme $1$). Donc
$$
E(G)=10\times\frac16+2\times\frac26-3\times\frac36=\frac{10+4-9}{6}=\frac56\approx 0{,}83.
$$
$E(G)>0$ : le jeu est favorable au joueur, qui gagne en moyenne environ $0{,}83$ euro par partie sur un grand nombre de parties. Avec une mise d'entrée $m$, le gain devient $G-m$ et $E(G-m)=\frac56-m$, nul pour $m=\frac56$ euro.

**Avec relance.** Notons $g(x)$ le gain associé au résultat $x$ : $g(6)=10$, $g(4)=g(5)=2$, $g(1)=g(2)=g(3)=-3$. Soit $X_1$ le premier résultat. Par la formule des probabilités totales sur le système complet $(X_1=x)_{1\leq x\leq 6}$, pour toute valeur $y$,
$$
P(G_R=y)=\sum_{x\notin R,\ g(x)=y}\frac16+\frac{\operatorname{card}(R)}{6}\,P(G=y),
$$
car sans relance le gain est $g(x)$, et après une relance il suit la loi de $G$ (second lancer indépendant du premier). Donc
$$
E(G_R)=\frac16\sum_{x\notin R}g(x)+\frac{\operatorname{card}(R)}{6}\,E(G)=\frac16\sum_{x=1}^{6}c_x,\qquad c_x=\begin{cases}g(x)&\text{si }x\notin R,\\ \frac56&\text{si }x\in R.\end{cases}
$$
Chaque terme se choisit séparément : on a intérêt à relancer exactement quand $g(x)<\frac56$, c'est-à-dire $R=\{1,2,3\}$. Alors
$$
E(G_R)=\frac16\left(3\times\frac56+2+2+10\right)=\frac{5}{12}+\frac{7}{3}=\frac{11}{4}=2{,}75.
$$
Contrôle par la loi : $P(G_R=10)=\frac16+\frac12\cdot\frac16=\frac14$, $P(G_R=2)=\frac13+\frac12\cdot\frac13=\frac12$, $P(G_R=-3)=\frac12\cdot\frac12=\frac14$, et $\frac{10}{4}+1-\frac34=\frac{11}{4}$.

## Erreurs fréquentes
- Faire la moyenne des trois gains possibles, $\frac{10+2-3}{3}=3$, sans pondérer par les probabilités.
- Oublier le signe moins de la perte.
