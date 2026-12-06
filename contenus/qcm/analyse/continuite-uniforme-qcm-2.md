---
id: continuite-uniforme-qcm-2
notions: [continuite-uniforme]
geste: rappeler
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : I \to \mathbb{R}$. Laquelle de ces propositions exprime que $f$ est uniformément continue sur $I$ ?

## Choix
- [ ] $\forall x \in I, \forall \varepsilon > 0, \exists \eta > 0, \forall y \in I, |x-y| \leq \eta \Rightarrow |f(x)-f(y)| \leq \varepsilon$
  > Non : ici $\eta$ peut dépendre de $x$. C'est la continuité sur $I$.
- [x] $\forall \varepsilon > 0, \exists \eta > 0, \forall x \in I, \forall y \in I, |x-y| \leq \eta \Rightarrow |f(x)-f(y)| \leq \varepsilon$
  > Juste : $\eta$ est choisi après $\varepsilon$ mais avant $x$ et $y$ ; il convient pour tous les couples de points.
- [ ] $\exists \eta > 0, \forall \varepsilon > 0, \forall x \in I, \forall y \in I, |x-y| \leq \eta \Rightarrow |f(x)-f(y)| \leq \varepsilon$
  > Non : $|f(x) - f(y)|$ serait inférieur à tout $\varepsilon > 0$, donc nul, dès que $|x - y| \leq \eta$. Sur un intervalle, cela force $f$ à être constante.
- [ ] $\forall \varepsilon > 0, \exists \eta > 0, \forall x \in I, \forall y \in I, |f(x)-f(y)| \leq \varepsilon \Rightarrow |x-y| \leq \eta$
  > Non : l'implication est dans le mauvais sens. Elle dit quelque chose sur la proximité des antécédents, pas sur celle des images.
