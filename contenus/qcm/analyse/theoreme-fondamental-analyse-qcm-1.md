---
id: theoreme-fondamental-analyse-qcm-1
notions: [theoreme-fondamental-analyse]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [la-primitive-unique]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction continue sur $\mathbb{R}$. Quelles affirmations sont vraies ?

## Choix
- [ ] Si $f$ est paire, toute primitive de $f$ est impaire.
  > Faux : si $F$ est une primitive impaire, $F+1$ est une primitive et $(F+1)(0)=1\neq0$, donc $F+1$ n'est pas impaire.
- [x] Si $f$ est paire, la primitive de $f$ qui s'annule en $0$ est impaire.
  > Juste : avec $F(x)=\int_0^xf$, la fonction $x\mapsto F(-x)+F(x)$ a pour dérivée $-f(-x)+f(x)=0$ sur l'intervalle $\mathbb{R}$ et vaut $0$ en $0$ : elle est nulle, donc $F(-x)=-F(x)$.
- [x] Si $f$ est impaire, toute primitive de $f$ est paire.
  > Juste : $F_0(x)=\int_0^xf$ est paire (la dérivée de $x\mapsto F_0(-x)-F_0(x)$ est $-f(-x)-f(x)=0$), et toute primitive s'écrit $F_0+c$ sur l'intervalle $\mathbb{R}$, qui reste paire.
- [ ] Si $f$ est paire, toute primitive de $f$ est paire.
  > Faux : pour $f=1$, la primitive $x\mapsto x$ n'est pas paire.
