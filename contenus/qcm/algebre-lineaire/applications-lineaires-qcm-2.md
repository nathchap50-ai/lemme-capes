---
id: applications-lineaires-qcm-2
notions: [applications-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [corps-de-base-oublie]
origine: lemme
relecture: a-relire
---

## Question
On considère $c:\mathbb{C}\to\mathbb{C}$, $z\mapsto\bar z$. Quelles affirmations sont vraies ?

## Choix
- [x] $c$ est $\mathbb{R}$-linéaire.
  > Juste : pour $\lambda\in\mathbb{R}$, $\overline{\lambda z+w}=\lambda\bar z+\bar w$.
- [ ] $c$ est $\mathbb{C}$-linéaire.
  > Faux : $c(i\cdot 1)=-i$ alors que $i\cdot c(1)=i$.
- [x] $c$ est un automorphisme du $\mathbb{R}$-espace vectoriel $\mathbb{C}$.
  > Juste : elle est $\mathbb{R}$-linéaire et bijective, puisque $c\circ c=\mathrm{id}$ (elle est sa propre réciproque).
- [ ] $c$ n'est pas linéaire, puisqu'elle n'est pas $\mathbb{C}$-linéaire.
  > Faux : la linéarité dépend du corps choisi ; sur $\mathbb{R}$, elle l'est.
