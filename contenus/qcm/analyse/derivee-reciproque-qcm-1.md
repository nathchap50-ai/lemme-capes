---
id: derivee-reciproque-qcm-1
notions: [derivee-reciproque]
geste: appliquer
difficulte: 2
duree: 3
confusions: [reciproque-derivee-mauvais-point, reciproque-et-inverse]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x) = x^3 + x$ sur $\mathbb{R}$ ; c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Que vaut $(f^{-1})'(2)$ ?

## Choix
- [x] $\dfrac{1}{4}$
  > Juste : $f(1) = 2$, donc $f^{-1}(2) = 1$, et $f'(1) = 3 + 1 = 4 \neq 0$. D'où $(f^{-1})'(2) = \frac{1}{f'(1)} = \frac14$.
- [ ] $\dfrac{1}{13}$
  > Faux : c'est $\frac{1}{f'(2)}$. Il faut évaluer $f'$ en $f^{-1}(2) = 1$, pas en $2$.
- [ ] $13$
  > Faux : c'est $f'(2)$. La dérivée de la réciproque fait intervenir l'inverse de $f'$, au point $f^{-1}(2)$.
- [ ] $-\dfrac{13}{100}$
  > Faux : c'est $\left(\frac1f\right)'(2) = -\frac{f'(2)}{f(2)^2} = -\frac{13}{10^2}$. Confusion entre la réciproque $f^{-1}$ et l'inverse $\frac1f$.
