---
id: equations-inequations-calcul-2
type: calcul
titre: "Modéliser par une inéquation"
notions: [equations-inequations, trinome-second-degre]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '[3, 7]'
origine: lemme
relecture: a-relire
---

## Énoncé
Un rectangle a un périmètre de $20$ cm. On note $x$ la longueur d'un de ses côtés, en cm. Pour quelles valeurs de $x$ l'aire du rectangle est-elle au moins égale à $21$ cm² ?

## Indices
1. Exprime l'autre côté en fonction de $x$, et précise les valeurs possibles de $x$.
2. Écris l'inéquation sur l'aire.
3. Trouve les racines du trinôme obtenu.

## Étape clé
Traduire l'énoncé : $x(10 - x) \geq 21$ avec $0 < x < 10$.

## Corrigé
Le demi-périmètre vaut $10$, donc l'autre côté mesure $10 - x$, avec $0 < x < 10$. L'aire vaut $x(10 - x)$ et l'on cherche
$$
x(10 - x) \geq 21 \iff x^2 - 10x + 21 \leq 0 \iff (x - 3)(x - 7) \leq 0 \iff 3 \leq x \leq 7.
$$
(Le trinôme a un coefficient de $x^2$ positif : il est négatif entre ses racines $3$ et $7$.) Ces valeurs sont dans $]0, 10[$. L'aire est au moins $21$ cm² pour $x \in [3, 7]$ ; elle est maximale, égale à $25$ cm², pour le carré ($x = 5$).
