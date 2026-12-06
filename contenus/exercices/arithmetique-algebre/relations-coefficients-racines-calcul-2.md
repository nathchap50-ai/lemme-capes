---
id: relations-coefficients-racines-calcul-2
type: calcul
titre: "Somme des inverses des racines"
notions: [relations-coefficients-racines]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [signe-relations-coefficients]
reponse: '\frac{3}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $x_1, x_2, x_3$ les racines complexes de $P = X^3 - 2X^2 + 3X - 4$. Justifie qu'elles sont non nulles et calcule $\dfrac{1}{x_1} + \dfrac{1}{x_2} + \dfrac{1}{x_3}$.

## Indices
1. Calcule $\sigma_3 = x_1x_2x_3$.
2. Réduis au même dénominateur.

## Étape clé
$\frac{1}{x_1} + \frac{1}{x_2} + \frac{1}{x_3} = \frac{\sigma_2}{\sigma_3}$.

## Corrigé
$P$ est unitaire de degré $3$ : $\sigma_1 = 2$, $\sigma_2 = 3$, $\sigma_3 = -(-4) = 4$. Comme $\sigma_3 = x_1x_2x_3 \neq 0$, aucune racine n'est nulle (on le voit aussi : $P(0) = -4 \neq 0$).
$$
\frac{1}{x_1} + \frac{1}{x_2} + \frac{1}{x_3} = \frac{x_2x_3 + x_1x_3 + x_1x_2}{x_1x_2x_3} = \frac{\sigma_2}{\sigma_3} = \frac34.
$$
