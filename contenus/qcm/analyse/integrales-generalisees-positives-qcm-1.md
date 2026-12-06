---
id: integrales-generalisees-positives-qcm-1
notions: [integrales-generalisees-positives]
geste: appliquer
difficulte: 2
duree: 3
confusions: [riemann-zero-infini-meme-condition]
origine: lemme
relecture: a-relire
---

## Question
On pose $f(t) = \dfrac{1}{t^2 + \sqrt t}$ pour $t > 0$. Quelle est la nature de $\displaystyle\int_0^{+\infty} f(t)\,\mathrm{d}t$ ?

## Choix
- [x] Elle converge : $f(t) \sim \frac{1}{\sqrt t}$ en $0$ et $f(t) \sim \frac{1}{t^2}$ en $+\infty$.
  > Juste : $f$ est positive ; en $0$, Riemann avec $\alpha = \frac12 < 1$ ; en $+\infty$, Riemann avec $\alpha = 2 > 1$. Les deux morceaux convergent.
- [ ] Elle diverge, car $f(t) \to +\infty$ quand $t \to 0^+$.
  > Faux : une fonction non bornée près d'une borne finie peut avoir une intégrale convergente, comme $\frac{1}{\sqrt t}$ sur $]0,1]$.
- [ ] Elle diverge en $0$, car $f(t) \sim \frac{1}{\sqrt t}$ et $\frac12 < 1$.
  > Faux : en $0$, la condition de convergence de $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$ est justement $\alpha < 1$. La condition $\alpha > 1$ concerne $+\infty$.
- [ ] On ne peut pas conclure, car $f$ n'a pas de primitive explicite.
  > Faux : les théorèmes de comparaison donnent la nature sans calculer de primitive.
