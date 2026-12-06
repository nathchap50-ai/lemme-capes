---
id: fonctions-generalites-qcm-1
notions: [fonctions-generalites]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [monotone-sur-chaque-intervalle-donc-sur-la-reunion]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R}^* \to \mathbb{R}$, $f(x) = -\frac{1}{x}$. Quelles affirmations sont justes ?

## Choix
- [x] $f$ est croissante sur $]0, +\infty[$.
  > Juste : $f'(x) = \frac{1}{x^2} > 0$ sur cet intervalle.
- [ ] $f$ est croissante sur $\mathbb{R}^*$, puisque $f'(x) > 0$ pour tout $x \neq 0$.
  > Faux : $f(-1) = 1 > f(1) = -1$. Le signe de la dérivée ne donne la monotonie que sur un **intervalle**.
- [x] $f$ est impaire.
  > Juste : $\mathbb{R}^*$ est symétrique et $f(-x) = \frac{1}{x} = -f(x)$.
- [ ] $f$ est majorée sur $]0, +\infty[$ par $0$ et ce majorant est un maximum.
  > Faux : $f(x) < 0$ pour $x > 0$, donc $0$ est bien un majorant (c'est même la borne supérieure), mais il n'est jamais atteint : pas de maximum.
