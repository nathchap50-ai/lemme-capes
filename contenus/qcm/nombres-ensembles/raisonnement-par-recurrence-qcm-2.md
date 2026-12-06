---
id: raisonnement-par-recurrence-qcm-2
notions: [raisonnement-par-recurrence]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [heredite-pas-des-le-rang-initial]
origine: lemme
relecture: a-relire
---

## Question
On « démontre » par récurrence l'assertion $P(n)$ : « dans tout ensemble de $n$ chevaux, tous ont la même couleur », pour $n \geq 1$. Initialisation : un cheval a la couleur de lui-même. Hérédité : dans un ensemble de $n + 1$ chevaux, on retire un cheval, les $n$ restants ont la même couleur ; on retire un autre cheval, les $n$ restants ont la même couleur ; les deux groupes ont des chevaux en commun, donc les $n + 1$ chevaux ont la même couleur. Où est l'erreur ?

## Choix
- [ ] L'initialisation est fausse.
  > $P(1)$ est vraie : un ensemble d'un seul cheval est d'une seule couleur.
- [x] L'hérédité est fausse pour $n = 1$.
  > Avec deux chevaux, les deux groupes d'un cheval sont disjoints : rien ne relie leurs couleurs. Le passage de $P(1)$ à $P(2)$ échoue, donc toute la chaîne.
- [ ] L'hérédité est fausse pour tout $n \geq 1$.
  > Pour $n \geq 2$, les deux groupes ont $n - 1 \geq 1$ chevaux en commun et l'argument fonctionne. C'est bien le seul cas $n = 1$ qui pose problème.
- [ ] Le principe de récurrence ne s'applique pas aux ensembles finis.
  > Il s'applique à toute famille d'assertions indexée par les entiers ; ici, c'est l'hérédité qui n'est pas valable pour tout $n \geq 1$.
