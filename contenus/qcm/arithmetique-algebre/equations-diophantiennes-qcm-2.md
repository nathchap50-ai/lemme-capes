---
id: equations-diophantiennes-qcm-2
notions: [equations-diophantiennes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [diophantienne-sans-diviser-par-d]
origine: lemme
relecture: a-relire
---

## Question
Quelles écritures décrivent **exactement** l'ensemble des solutions entières de $3x + 5y = 1$ (avec $k$ parcourant $\mathbb{Z}$) ?

## Choix
- [x] $(2 + 5k,\ -1 - 3k)$
  > Juste : $(2, -1)$ est solution et $\operatorname{pgcd}(3, 5) = 1$, donc les solutions sont $(2 + 5k, -1 - 3k)$.
- [ ] $(2 + 3k,\ -1 - 5k)$
  > Faux : $3(2 + 3k) + 5(-1 - 5k) = 1 - 16k \neq 1$ pour $k \neq 0$. Les coefficients sont échangés.
- [x] $(-3 + 5k,\ 2 - 3k)$
  > Juste : $(-3, 2)$ est une autre solution particulière ; c'est la même famille, décalée ($k$ remplacé par $k - 1$).
- [ ] $(2 + 10k,\ -1 - 6k)$
  > Faux : ce sont bien des solutions, mais il en manque, par exemple $(7, -4)$.
