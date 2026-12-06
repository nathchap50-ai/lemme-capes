---
id: series-de-fonctions-qcm-3
notions: [series-de-fonctions]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [uniforme-donc-derivee-converge]
origine: lemme
relecture: a-relire
---

## Question
Pour $x \in \mathbb{R}$, on pose $S(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{\sin(nx)}{n^2}$. Quelles affirmations sont justifiées ?

## Choix
- [x] La série converge normalement sur $\mathbb{R}$ et $S$ est continue sur $\mathbb{R}$.
  > Juste : $\left|\frac{\sin(nx)}{n^2}\right| \leq \frac{1}{n^2}$, $\sum \frac{1}{n^2}$ converge, et les termes sont continus.
- [ ] $S$ est dérivable sur $\mathbb{R}$ et $S'(x) = \sum_{n=1}^{+\infty} \frac{\cos(nx)}{n}$, par dérivation terme à terme.
  > Faux : la série dérivée $\sum \frac{\cos(nx)}{n}$ diverge en $x = 0$ (série harmonique) ; l'hypothèse de convergence uniforme des dérivées n'est pas vérifiée.
- [x] $\displaystyle\int_0^{\pi} S(x)\,\mathrm{d}x = \sum_{n=1}^{+\infty} \frac{1 - (-1)^n}{n^3}$.
  > Juste : convergence uniforme sur le segment $[0,\pi]$ de fonctions continues, donc intégration terme à terme, et $\int_0^\pi \sin(nx)\,\mathrm{d}x = \frac{1 - \cos(n\pi)}{n} = \frac{1 - (-1)^n}{n}$.
- [ ] La convergence normale sur $\mathbb{R}$ prouve que $S$ est de classe $C^1$.
  > Faux : la convergence normale de $\sum f_n$ ne donne que la continuité. Pour la dérivation, c'est la série $\sum f_n'$ qui doit converger uniformément.
