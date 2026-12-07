---
id: changement-de-base-qcm-3
notions: [changement-de-base]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [formule-changement-base-inversee]
origine: lemme
relecture: a-relire
---

## Question
$f$ a pour matrice $A$ dans $\mathcal{B}$, et $P=P_{\mathcal{B}\to\mathcal{B}'}$. Quelle est la matrice de $f$ dans $\mathcal{B}'$ ?

## Choix
- [x] $P^{-1}AP$
  > Juste : pour $x$ de coordonnées $X'$ dans $\mathcal{B}'$, on passe dans $\mathcal{B}$ ($PX'$), on applique $A$, puis on revient dans $\mathcal{B}'$ ($P^{-1}$).
- [ ] $PAP^{-1}$
  > Faux : c'est la matrice dans $\mathcal{B}'$ quand $P$ est la matrice de passage de $\mathcal{B}'$ à $\mathcal{B}$.
- [ ] $P^{\top}AP$
  > Faux : cela ne coïncide avec $P^{-1}AP$ que si $P^{\top}=P^{-1}$, ce qui n'est pas le cas en général.
- [ ] $A$
  > Faux : la matrice d'un endomorphisme dépend de la base.
