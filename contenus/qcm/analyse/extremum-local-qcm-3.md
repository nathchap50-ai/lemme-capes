---
id: extremum-local-qcm-3
notions: [extremum-local]
geste: appliquer
difficulte: 2
duree: 3
confusions: [croissante-donc-pas-extremum, derivee-nulle-donc-extremum]
origine: lemme
relecture: a-relire
---

## Question
Parmi les fonctions suivantes, définies sur $\mathbb{R}$, lesquelles admettent un extremum local en $0$ ?

## Choix
- [x] $x \mapsto 5$
  > Juste : $f(x) = f(0)$ pour tout $x$, donc $0$ est à la fois un maximum et un minimum local (non stricts). La fonction est pourtant croissante.
- [ ] $x \mapsto x^3 + x$
  > Faux : sa dérivée $3x^2 + 1$ est strictement positive, la fonction est strictement croissante sur $\mathbb{R}$, ouvert : aucun extremum.
- [x] $x \mapsto |x|$
  > Juste : minimum global strict en $0$, bien que la fonction n'y soit pas dérivable.
- [x] $x \mapsto x^4$
  > Juste : $x^4 > 0 = f(0)$ pour $x \neq 0$. Ici $f''(0) = 0$ : le test d'ordre 2 ne conclut pas, il faut comparer directement.
- [ ] $x \mapsto x^3$
  > Faux : $f'(0) = 0$ mais $f$ est strictement croissante, donc $f(x) < f(0) < f(y)$ pour $x < 0 < y$.
