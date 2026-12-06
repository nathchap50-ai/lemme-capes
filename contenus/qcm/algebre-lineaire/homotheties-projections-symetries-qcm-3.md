---
id: homotheties-projections-symetries-qcm-3
notions: [homotheties-projections-symetries]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $p$ une projection de $E$, différente de $\mathrm{id}_E$. Quelles affirmations sont vraies ?

## Choix
- [x] $E=\operatorname{Im} p\oplus\operatorname{Ker} p$.
  > Juste : $x=p(x)+\big(x-p(x)\big)$, et $\operatorname{Im} p\cap\operatorname{Ker} p=\{0\}$ car $p$ vaut l'identité sur son image.
- [ ] $p$ est injective.
  > Faux : si $p\neq\mathrm{id}_E$, $\operatorname{Ker} p\neq\{0\}$ (sinon $p\circ p=p$ donnerait $p=\mathrm{id}_E$).
- [x] $\operatorname{Im} p=\{x\in E,\ p(x)=x\}$.
  > Juste : si $y=p(x)$, $p(y)=p^2(x)=p(x)=y$ ; réciproquement un $x$ tel que $p(x)=x$ est dans l'image.
- [x] $\mathrm{id}_E-p$ est une projection.
  > Juste : $(\mathrm{id}_E-p)^2=\mathrm{id}_E-2p+p^2=\mathrm{id}_E-p$.
