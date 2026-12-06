---
id: decomposition-elements-simples-qcm-2
notions: [decomposition-elements-simples]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [elements-simples-pole-multiple, constante-sur-trinome-irreductible]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la forme de la décomposition en éléments simples dans $\mathbb{R}(X)$ de $F = \dfrac{X + 1}{(X - 1)^2(X^2 + 1)}$ (avec $a, b, c, d$ réels) ?

## Choix
- [x] $\dfrac{a}{X - 1} + \dfrac{b}{(X - 1)^2} + \dfrac{cX + d}{X^2 + 1}$
  > Juste : deux termes pour le pôle double, un numérateur de degré au plus $1$ sur le trinôme irréductible, pas de partie entière car $\deg(X + 1) < 4$.
- [ ] $\dfrac{b}{(X - 1)^2} + \dfrac{cX + d}{X^2 + 1}$
  > Faux : il manque le terme en $\frac{1}{X - 1}$ pour le pôle double.
- [ ] $\dfrac{a}{X - 1} + \dfrac{b}{(X - 1)^2} + \dfrac{d}{X^2 + 1}$
  > Faux : au-dessus de $X^2 + 1$, il faut un numérateur $cX + d$.
- [ ] $\dfrac{a}{X - 1} + \dfrac{b}{(X - 1)^2} + \dfrac{c}{X - i} + \dfrac{d}{X + i}$
  > Faux dans $\mathbb{R}(X)$ : c'est la forme dans $\mathbb{C}(X)$, avec des coefficients complexes.
