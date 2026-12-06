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
  > Juste : avec $F(x)=\int_0^xf$ et le changement de variable $t=-s$, $F(-x)=-\int_0^xf(-s)\,\mathrm{d}s=-F(x)$.
- [x] Si $f$ est impaire, toute primitive de $f$ est paire.
  > Juste : $F_0(x)=\int_0^xf$ est paire par le même calcul, et toute primitive s'écrit $F_0+c$ sur l'intervalle $\mathbb{R}$, qui reste paire.
- [ ] Si $f$ est paire, toute primitive de $f$ est paire.
  > Faux : pour $f=1$, la primitive $x\mapsto x$ n'est pas paire.
