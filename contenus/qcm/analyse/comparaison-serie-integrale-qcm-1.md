---
id: comparaison-serie-integrale-qcm-1
notions: [comparaison-serie-integrale]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [serie-integrale-sans-monotonie]
origine: lemme
relecture: a-relire
---

## Question
Soit $f:[1,+\infty[\,\to\mathbb{R}$ continue et positive. On veut conclure que $\sum f(n)$ et $\int_1^{+\infty}f$ sont de même nature. Quelle hypothèse supplémentaire suffit ?

## Choix
- [x] $f$ est décroissante.
  > Juste : c'est l'hypothèse du théorème ; elle donne $\int_k^{k+1}f\leq f(k)\leq\int_{k-1}^kf$.
- [ ] $f$ tend vers $0$ en $+\infty$.
  > Faux : $f(x)=\sin^2(\pi x)/x$ est continue, positive, tend vers $0$, s'annule aux entiers ($\sum f(n)$ converge), mais $\int_1^{+\infty}f$ diverge, car $\int_k^{k+1}f\geq\frac{1}{2(k+1)}$.
- [ ] Aucune : continuité et positivité suffisent.
  > Faux : $f(x)=\sin^2(\pi x)$ donne $\sum f(n)$ convergente et $\int_1^{+\infty}f$ divergente.
- [ ] $f$ est dérivable.
  > Faux : $\sin^2(\pi x)$ est dérivable et le contre-exemple tient. C'est la monotonie qui compte.
