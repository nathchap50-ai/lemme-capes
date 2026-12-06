---
id: equations-diophantiennes-calcul-2
type: calcul
titre: "Payer avec des pièces et des billets"
notions: [equations-diophantiennes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '4'
origine: lemme
relecture: a-relire
---

## Énoncé
On dispose d'autant de pièces de $2$ € et de billets de $5$ € que l'on veut. De combien de façons peut-on payer exactement $41$ € ? Donne-les toutes.

## Indices
1. Modélise : $2x + 5y = 41$ avec $x, y \in \mathbb{N}$.
2. Trouve une solution particulière, puis la solution générale dans $\mathbb{Z}^2$.
3. Ajoute les conditions $x \geq 0$ et $y \geq 0$ sur le paramètre.

## Étape clé
Traduire les contraintes de signe en un encadrement du paramètre $k$.

## Corrigé
On cherche $(x, y) \in \mathbb{N}^2$ avec $2x + 5y = 41$ ($x$ pièces, $y$ billets).

$(3, 7)$ est solution : $6 + 35 = 41$. Comme $\operatorname{pgcd}(2, 5) = 1$, si $2x + 5y = 41$, alors $2(x - 3) = -5(y - 7)$, donc $5 \mid x - 3$ (Gauss) : $x = 3 + 5k$, puis $y = 7 - 2k$, $k \in \mathbb{Z}$ ; et réciproquement ces couples sont solutions.

Contraintes : $x \geq 0 \iff k \geq -\frac35 \iff k \geq 0$ ; $y \geq 0 \iff k \leq \frac72 \iff k \leq 3$. Donc $k \in \{0, 1, 2, 3\}$ :
$$
(3, 7),\quad (8, 5),\quad (13, 3),\quad (18, 1).
$$
Il y a $4$ façons de payer.

## Erreurs fréquentes
- Oublier que $k$ est entier en traduisant $k \geq -0{,}6$.
- Compter aussi $k = -1$ ou $k = 4$, qui donnent un nombre négatif de pièces ou de billets.
