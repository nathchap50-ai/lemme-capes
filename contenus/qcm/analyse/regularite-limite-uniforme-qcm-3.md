---
id: regularite-limite-uniforme-qcm-3
notions: [regularite-limite-uniforme]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $n \geq 1$ et $x \in [0,1]$, on pose $f_n(x) = n \sin\dfrac{x}{n}$. On admet que $|\sin u - u| \leq \dfrac{|u|^3}{6}$ pour tout réel $u$. Que vaut $\displaystyle\lim_{n \to +\infty} \int_0^1 f_n(x)\,\mathrm{d}x$ ?

## Choix
- [ ] $0$
  > Faux : $f_n(x)$ ne tend pas vers $0$ ; à $x$ fixé, $n \sin\frac{x}{n} \sim n \cdot \frac{x}{n} = x$.
- [x] $\frac12$
  > Juste : $|f_n(x) - x| \leq n \cdot \frac{(x/n)^3}{6} \leq \frac{1}{6n^2}$ sur $[0,1]$, donc $(f_n)$ converge uniformément vers $x \mapsto x$, fonctions continues sur un segment : la limite des intégrales est $\int_0^1 x\,\mathrm{d}x = \frac12$.
- [ ] $1$
  > Faux : c'est $\lim f_n(1)$, pas la limite de l'intégrale.
- [ ] On ne peut pas conclure sans calculer $\int_0^1 f_n$.
  > Faux : la convergence uniforme sur le segment $[0,1]$ suffit. Le calcul direct, $n^2\left(1 - \cos\frac1n\right) \to \frac12$, le confirme.
