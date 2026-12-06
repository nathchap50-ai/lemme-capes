---
id: integrales-generalisees-positives-qcm-2
notions: [integrales-generalisees-positives]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [comparaison-integrale-sans-signe]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ et $g$ continues sur $[1,+\infty[$ avec $f \leq g$ sur cet intervalle, et $\int_1^{+\infty} g$ convergente. Quelle hypothèse supplémentaire permet de conclure que $\int_1^{+\infty} f$ converge ?

## Choix
- [ ] Aucune : $f \leq g$ suffit.
  > Faux : $f = -1$ et $g(t) = \frac{1}{t^2}$ vérifient $f \leq g$, $\int_1^{+\infty} g$ converge, et $\int_1^{+\infty} f$ diverge.
- [x] $f \geq 0$ sur $[1,+\infty[$.
  > Juste : c'est le théorème de comparaison ; $x \mapsto \int_1^x f$ est alors croissante et majorée par $\int_1^{+\infty} g$.
- [ ] $f(t) \to 0$ quand $t \to +\infty$.
  > Faux : $f(t) = -\frac1t$ tend vers $0$, vérifie $f \leq \frac{1}{t^2}$, et $\int_1^{+\infty} f$ diverge.
- [ ] $g \geq 0$ sur $[1,+\infty[$.
  > Faux : l'exemple $f = -1$, $g(t) = \frac{1}{t^2}$ a déjà $g \geq 0$. C'est la positivité de la plus petite fonction qui compte.
