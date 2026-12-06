---
id: espaces-vectoriels-qcm-3
notions: [espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On munit $\mathbb{R}^2$ de l'addition usuelle et de la loi externe $\lambda\cdot(x,y)=(\lambda x,0)$. Quel axiome des espaces vectoriels n'est **pas** vérifié ?

## Choix
- [ ] $\lambda\cdot(u+v)=\lambda\cdot u+\lambda\cdot v$
  > Faux : les deux membres valent $(\lambda(x+x'),0)$ pour $u=(x,y)$, $v=(x',y')$.
- [ ] $(\lambda+\mu)\cdot u=\lambda\cdot u+\mu\cdot u$
  > Faux : les deux membres valent $((\lambda+\mu)x,0)$.
- [ ] $\lambda\cdot(\mu\cdot u)=(\lambda\mu)\cdot u$
  > Faux : les deux membres valent $(\lambda\mu x,0)$.
- [x] $1\cdot u=u$
  > Juste : $1\cdot(0,1)=(0,0)\neq(0,1)$. Cet axiome n'est pas une formalité : c'est lui qui interdit les lois externes « dégénérées » comme celle-ci.
