---
id: fonction-logarithme-qcm-2
notions: [fonction-logarithme]
geste: appliquer
difficulte: 2
duree: 3
confusions: [une-constante-sur-reunion-intervalles]
origine: lemme
relecture: a-relire
---

## Question
Soit $F$ une fonction dérivable sur $\mathbb{R}^*$ telle que $F'(x) = \frac1x$ pour tout $x \neq 0$, et $F(1) = 0$. Que peut-on affirmer ?

## Choix
- [ ] $F(x) = \ln|x|$ pour tout $x \neq 0$.
  > Faux : la condition $F(1) = 0$ ne fixe la constante que sur $]0, +\infty[$. La fonction égale à $\ln|x| + 5$ pour $x < 0$ et à $\ln x$ pour $x > 0$ convient aussi.
- [x] $F(x) = \ln x$ pour tout $x > 0$.
  > Juste : sur l'intervalle $]0, +\infty[$, $F - \ln$ a une dérivée nulle, donc elle est constante, égale à $F(1) - \ln 1 = 0$.
- [ ] $F(-1) = 0$.
  > Faux : la valeur en $-1$ n'est pas déterminée, car $\mathbb{R}^*$ n'est pas un intervalle.
- [x] Il existe un réel $C$ tel que $F(x) = \ln(-x) + C$ pour tout $x < 0$.
  > Juste : sur l'intervalle $]-\infty, 0[$, $x \mapsto \ln(-x)$ a pour dérivée $\frac{-1}{-x} = \frac1x$, donc $F - \ln(-\cdot)$ y est constante.
