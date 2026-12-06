---
id: primitives-fractions-rationnelles-qcm-2
notions: [primitives-fractions-rationnelles]
geste: rappeler
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la forme de la décomposition en éléments simples **dans $\mathbb{R}(X)$** de $F = \dfrac{X+3}{(X-1)^2(X^2+1)}$ ? Les lettres $a, b, c, d$ désignent des réels.

## Choix
- [x] $\dfrac{a}{X-1} + \dfrac{b}{(X-1)^2} + \dfrac{cX+d}{X^2+1}$
  > Juste : le pôle double $1$ apporte deux termes, le facteur irréductible $X^2+1$ un terme de numérateur de degré au plus $1$. Ici $\deg(X+3) < 4$, donc pas de partie entière.
- [ ] $\dfrac{a}{X-1} + \dfrac{b}{(X-1)^2} + \dfrac{c}{X^2+1}$
  > Faux : au-dessus d'un trinôme irréductible, le numérateur est de degré au plus $1$. Imposer $cX + d$ avec $c = 0$ ne permet pas en général d'obtenir l'égalité.
- [ ] $\dfrac{b}{(X-1)^2} + \dfrac{cX+d}{X^2+1}$
  > Faux : un pôle double impose les deux termes $\frac{a}{X-1}$ et $\frac{b}{(X-1)^2}$. Le terme en $\frac{1}{X-1}$ est souvent oublié.
- [ ] $\dfrac{a}{X-1} + \dfrac{b}{(X-1)^2} + \dfrac{c}{X-i} + \dfrac{d}{X+i}$
  > Faux dans $\mathbb{R}(X)$ : c'est la forme de la décomposition dans $\mathbb{C}(X)$, et les coefficients $c$ et $d$ y sont complexes conjugués, pas réels.
