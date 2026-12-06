---
id: trigonometrie-par-les-complexes-qcm-3
notions: [trigonometrie-par-les-complexes]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [partie-reelle-quotient]
origine: lemme
relecture: a-relire
---

## Question
Soit $n \in \mathbb{N}$, $x \in \mathbb{R}$ et $S = \sum_{k=0}^{n} e^{ikx}$. Quelles affirmations sont vraies ?

## Choix
- [ ] $S = \frac{1 - e^{i(n+1)x}}{1 - e^{ix}}$ pour tout réel $x$.
  > Pour $x \in 2\pi\mathbb{Z}$, la raison $e^{ix}$ vaut $1$ et le dénominateur est nul.
- [x] Si $x \in 2\pi\mathbb{Z}$, alors $S = n + 1$.
  > Chacun des $n + 1$ termes vaut $1$.
- [x] Si $x \notin 2\pi\mathbb{Z}$, alors $S = e^{inx/2}\,\frac{\sin\frac{(n+1)x}{2}}{\sin\frac{x}{2}}$.
  > On factorise numérateur et dénominateur par l'angle moitié : $1 - e^{i\theta} = -2i\sin\frac{\theta}{2}\, e^{i\theta/2}$.
- [ ] $\sum_{k=0}^{n} \cos(kx) = \frac{\mathrm{Re}\left(1 - e^{i(n+1)x}\right)}{\mathrm{Re}\left(1 - e^{ix}\right)}$ pour $x \notin 2\pi\mathbb{Z}$.
  > La partie réelle d'un quotient n'est pas le quotient des parties réelles : il faut d'abord factoriser par l'angle moitié pour obtenir un réel au dénominateur.
