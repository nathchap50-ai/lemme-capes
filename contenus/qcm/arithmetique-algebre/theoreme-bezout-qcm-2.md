---
id: theoreme-bezout-qcm-2
notions: [theoreme-bezout]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [bezout-reciproque-d]
origine: lemme
relecture: a-relire
---

## Question
On sait seulement qu'il existe $u, v \in \mathbb{Z}$ tels que $6u + 15v = 9$. Que peut-on en conclure ?

## Choix
- [ ] $\operatorname{pgcd}(6, 15) = 9$
  > Faux : $9$ ne divise pas $6$, ce n'est donc pas un diviseur commun. Une relation $au + bv = d$ montre seulement que le PGCD divise $d$.
- [x] $\operatorname{pgcd}(6, 15)$ divise $9$.
  > Juste : le PGCD divise $6u$ et $15v$, donc leur somme.
- [ ] $6$ et $15$ sont premiers entre eux.
  > Faux : il faudrait une relation égale à $1$ ; d'ailleurs $\operatorname{pgcd}(6, 15) = 3$.
- [x] Il existe $u', v' \in \mathbb{Z}$ tels que $6u' + 15v' = 3$.
  > Juste, mais pas grâce à l'hypothèse : c'est l'identité de Bézout, puisque $\operatorname{pgcd}(6, 15) = 3$ (par exemple $6 \times 3 - 15 = 3$).
