---
id: theoreme-du-rang-qcm-2
notions: [theoreme-du-rang]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f\in\mathcal{L}(E,F)$ avec $\dim E=3$ et $\dim F=4$. Quelles affirmations sont vraies ?

## Choix
- [ ] $f$ peut être surjective.
  > Faux : $\operatorname{rg} f\leq\dim E=3<4$.
- [x] $f$ peut être injective.
  > Juste : par exemple $(x,y,z)\mapsto(x,y,z,0)$ de $\mathbb{R}^3$ dans $\mathbb{R}^4$.
- [x] Si $f$ est injective, $\operatorname{rg} f=3$.
  > Juste : $\dim\operatorname{Ker} f=0$ et $\operatorname{rg} f=3-0$.
- [ ] Si $f$ est injective, elle est bijective.
  > Faux : l'équivalence injective-bijective suppose $\dim E=\dim F$.
