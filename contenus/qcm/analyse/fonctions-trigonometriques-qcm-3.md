---
id: fonctions-trigonometriques-qcm-3
notions: [fonctions-trigonometriques]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles limites sont correctes ?

## Choix
- [x] $\lim_{x \to 0} \frac{\sin(3x)}{x} = 3$
  > Juste : $\frac{\sin 3x}{x} = 3 \cdot \frac{\sin 3x}{3x}$ et $\frac{\sin u}{u} \to 1$ quand $u \to 0$.
- [ ] $\lim_{x \to +\infty} \frac{\sin x}{x} = 1$
  > Faux : $\left|\frac{\sin x}{x}\right| \leq \frac{1}{x} \to 0$. La limite $1$ n'a lieu qu'en $0$.
- [x] $\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac12$
  > Juste : $1 - \cos x = 2\sin^2\frac x2$, donc le quotient vaut $\frac12\left(\frac{\sin(x/2)}{x/2}\right)^2$.
- [ ] $\lim_{x \to 0} \frac{\tan x}{x} = 0$
  > Faux : $\frac{\tan x}{x} = \frac{\sin x}{x}\cdot\frac{1}{\cos x} \to 1$.
