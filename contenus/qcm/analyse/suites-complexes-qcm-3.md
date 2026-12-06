---
id: suites-complexes-qcm-3
notions: [suites-complexes]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On définit $(z_n)$ par $z_0 = 0$ et $z_{n+1} = \frac{i}{2} z_n + 1$ pour tout $n \in \mathbb{N}$. Vers quelle limite la suite converge-t-elle ?

## Choix
- [ ] $2$
  > Faux : c'est la limite qu'on obtiendrait avec $z_{n+1} = \frac{1}{2} z_n + 1$. Ici le point fixe est $\frac{1}{1 - i/2}$.
- [x] $\frac{4 + 2i}{5}$
  > Juste : le point fixe est $\omega = \frac{1}{1 - \frac{i}{2}} = \frac{2}{2-i} = \frac{2(2+i)}{5}$, et $z_n - \omega = \left(\frac{i}{2}\right)^n (z_0 - \omega) \to 0$ car $\left|\frac{i}{2}\right| = \frac{1}{2} < 1$.
- [ ] La suite diverge, car $\left(\left(\frac{i}{2}\right)^n\right)$ tourne autour de $0$ sans s'arrêter.
  > Faux : les points tournent, mais leur module $\frac{1}{2^n}$ tend vers $0$ ; la suite converge.
- [ ] $\frac{4 - 2i}{5}$
  > Faux : c'est une erreur de signe en résolvant $\omega = \frac{i}{2}\omega + 1$ ; on obtient $\omega\left(1 - \frac{i}{2}\right) = 1$, et non $\omega\left(1 + \frac{i}{2}\right) = 1$.
