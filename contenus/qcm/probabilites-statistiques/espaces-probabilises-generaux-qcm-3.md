---
id: espaces-probabilises-generaux-qcm-3
notions: [espaces-probabilises-generaux]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [limite-sans-monotonie-evenements]
origine: lemme
relecture: a-relire
---

## Question
Soit $(A_n)_{n\in\mathbb{N}}$ une suite d'événements d'un espace probabilisé $(\Omega,\mathcal{A},P)$. Quelles affirmations sont vraies ?

## Choix
- [x] Si $A_n\subset A_{n+1}$ pour tout $n$, alors $P\big(\bigcup_nA_n\big)=\lim_{n\to+\infty}P(A_n)$.
  > Juste : c'est la continuité croissante.
- [x] Dans tous les cas, $P\big(\bigcup_nA_n\big)\leq\sum_{n=0}^{+\infty}P(A_n)$.
  > Juste : c'est la sous-additivité, le membre de droite pouvant valoir $+\infty$.
- [ ] Dans tous les cas, si $P(A_n)$ admet une limite $\ell$, alors $P\big(\bigcup_nA_n\big)=\ell$.
  > Faux : avec des lancers indépendants d'une pièce équilibrée et $A_n$ = « pile au lancer $n$ », $P(A_n)=\frac12$ pour tout $n$, mais $\bigcup_nA_n$ = « au moins un pile » a probabilité $1$.
- [x] Si les $A_n$ sont deux à deux incompatibles, alors $P(A_n)\to 0$.
  > Juste : par $\sigma$-additivité, $\sum_nP(A_n)=P\big(\bigcup_nA_n\big)\leq 1$ ; la série converge, donc son terme général tend vers $0$.
