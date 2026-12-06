---
id: puissances-matrices-qcm-2
notions: [puissances-matrices]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [pdp-puissance]
origine: lemme
relecture: a-relire
---

## Question
Si $A=PDP^{-1}$, que vaut $A^k$ pour $k\in\mathbb{N}$ ?

## Choix
- [x] $PD^kP^{-1}$
  > Juste : dans $(PDP^{-1})(PDP^{-1})\cdots$, chaque $P^{-1}P$ intérieur vaut $I_n$.
- [ ] $P^kD^kP^{-k}$
  > Faux : les matrices ne commutent pas, on ne peut pas regrouper les $P$.
- [ ] $D^k$
  > Faux : $D^k$ est la matrice de l'endomorphisme $f^k$ dans la base de vecteurs propres, pas dans la base de départ.
- [ ] $P^{-1}D^kP$
  > Faux : l'ordre des facteurs est celui de $A=PDP^{-1}$.
