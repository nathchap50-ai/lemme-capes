---
id: division-euclidienne-polynomes-qcm-1
notions: [division-euclidienne-polynomes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [reste-degre-mal-borne]
origine: lemme
relecture: a-relire
---

## Question
Quel est le reste de la division euclidienne de $X^5 + 1$ par $X^2 + 1$ ?

## Choix
- [x] $X + 1$
  > Juste : $X^5 = X(X^2)^2$ et $X^4 - 1 = (X^2 + 1)(X^2 - 1)$, donc $X^5 + 1 = (X^2 + 1)(X^3 - X) + X + 1$, et $\deg(X + 1) < 2$.
- [ ] $2$
  > Faux : c'est la valeur en $1$ ; le reste n'est pas forcément constant, il est de degré au plus $1$.
- [ ] $-X + 1$
  > Faux : erreur de signe ; $X^4 \equiv 1$ modulo $X^2 + 1$, car $X^2 \equiv -1$.
- [ ] $0$
  > Faux : $i$ est racine de $X^2 + 1$ mais pas de $X^5 + 1$ ($i^5 + 1 = i + 1$).
