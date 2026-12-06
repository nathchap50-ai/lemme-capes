---
id: espaces-probabilises-generaux-qcm-2
notions: [espaces-probabilises-generaux]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [probabilite-nulle-donc-impossible]
origine: lemme
relecture: a-relire
---

## Question
On lance indéfiniment une pièce équilibrée, les lancers étant indépendants. Soit $N$ l'événement « on n'obtient jamais pile ». Quelles affirmations sont vraies ?

## Choix
- [x] $P(N)=0$.
  > Juste : $N=\bigcap_nB_n$ où $B_n$ = « face aux $n$ premiers lancers » ; la suite $(B_n)$ est décroissante et $P(B_n)=2^{-n}$, donc par continuité décroissante $P(N)=\lim 2^{-n}=0$.
- [ ] $N$ est l'événement impossible.
  > Faux : la suite de lancers « face, face, face, … » réalise $N$, donc $N\neq\varnothing$. Il est seulement négligeable.
- [x] L'événement « on obtient au moins un pile » est presque sûr.
  > Juste : c'est le contraire de $N$, de probabilité $1-0=1$.
- [ ] On ne peut pas calculer $P(N)$, car $\left(\frac12\right)^{\infty}$ n'a pas de sens.
  > Faux : on ne manipule pas de puissance infinie ; on passe à la limite grâce à la continuité décroissante, qui découle de la $\sigma$-additivité.
