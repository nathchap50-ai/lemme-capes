---
id: changement-de-variable-qcm-2
notions: [changement-de-variable]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [changement-variable-mal-pose]
origine: lemme
relecture: a-relire
---

## Question
Dans la formule $\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$, quelles hypothèses suffisent ?

## Choix
- [x] $\varphi$ de classe $C^1$ sur $[\alpha,\beta]$ et $f$ continue sur un intervalle contenant $\varphi([\alpha,\beta])$.
  > Juste : c'est l'énoncé du programme ; la preuve dérive $F\circ\varphi$ où $F$ est une primitive de $f$.
- [ ] $\varphi$ bijective de $[\alpha,\beta]$ sur $[\varphi(\alpha),\varphi(\beta)]$ et $f$ continue.
  > Faux : la bijectivité n'est pas nécessaire, et sans $\varphi$ de classe $C^1$ la formule n'a pas de sens.
- [ ] $\varphi$ de classe $C^1$ sur $[\alpha,\beta]$ et $f$ continue entre $\varphi(\alpha)$ et $\varphi(\beta)$.
  > Faux : $\varphi$ peut sortir de cet intervalle ($\sin$ sur $[0,\pi]$ va de $0$ à $0$ en passant par $1$) ; il faut que $f$ soit continue sur un intervalle contenant toutes les valeurs de $\varphi$.
- [ ] $\varphi$ dérivable sur $]\alpha,\beta[$, sans autre condition.
  > Faux : $\varphi(t)=\frac1t$ est dérivable sur $]-1,0[\cup]0,1[$ et conduit à un résultat absurde sur $\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}$.
