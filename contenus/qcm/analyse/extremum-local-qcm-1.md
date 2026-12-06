---
id: extremum-local-qcm-1
notions: [extremum-local]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [derivee-nulle-donc-extremum]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction dérivable sur $\mathbb{R}$ et $a \in \mathbb{R}$ tel que $f'(a) = 0$. Que peux-tu affirmer ?

## Choix
- [ ] $f$ admet un extremum local en $a$.
  > Faux : $x \mapsto x^3$ a une dérivée nulle en $0$ sans extremum, car $f(x) < 0 < f(y)$ pour $x < 0 < y$.
- [ ] $f$ admet un extremum local en $a$ si de plus $f''(a) = 0$.
  > Faux : $x \mapsto x^3$ vérifie aussi $f''(0) = 0$. Le test d'ordre 2 ne conclut que si $f''(a) \neq 0$.
- [x] La tangente à la courbe de $f$ au point d'abscisse $a$ est horizontale.
  > Juste : la tangente a pour coefficient directeur $f'(a) = 0$. C'est tout ce que l'hypothèse donne.
- [ ] $f$ change de sens de variation en $a$.
  > Faux : $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$.
