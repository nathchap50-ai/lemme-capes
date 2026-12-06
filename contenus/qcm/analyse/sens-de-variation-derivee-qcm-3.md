---
id: sens-de-variation-derivee-qcm-3
notions: [sens-de-variation-derivee]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ dérivable sur $\mathbb{R}$ avec $f'(0) = 1$. Que peux-tu affirmer ?

## Choix
- [ ] $f$ est croissante sur un intervalle $]-\varepsilon, \varepsilon[$ avec $\varepsilon > 0$.
  > Faux : $f(x) = x + 2x^2\sin\frac1x$, $f(0) = 0$, vérifie $f'(0) = 1$, mais $f'(\frac{1}{2k\pi}) = -1$ pour tout $k \geq 1$ : $f$ n'est monotone sur aucun voisinage de $0$.
- [x] Il existe $\varepsilon > 0$ tel que $f(x) < f(0) < f(y)$ pour $-\varepsilon < x < 0 < y < \varepsilon$.
  > Juste : $\frac{f(x) - f(0)}{x} \to 1$, donc ce quotient est strictement positif pour $0 < |x| < \varepsilon$. On compare à $f(0)$ seulement, ce qui n'est pas une monotonie.
- [ ] $f'(x) > 0$ pour $x$ assez proche de $0$.
  > Faux sans continuité de $f'$ en $0$ : même contre-exemple.
- [x] Si de plus $f'$ est continue en $0$, $f$ est strictement croissante sur un intervalle $]-\varepsilon, \varepsilon[$.
  > Juste : par continuité, $f' > 0$ sur un voisinage $]-\varepsilon, \varepsilon[$, qui est un intervalle.
