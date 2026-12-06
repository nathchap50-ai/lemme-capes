---
id: inegalites-convexite-qcm-2
notions: [inegalites-convexite]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [jensen-poids-quelconques]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ convexe sur $\mathbb{R}$. Laquelle de ces inégalités est garantie pour **tous** réels $x$ et $y$ ?

## Choix
- [x] $f\left(\frac{x + 2y}{3}\right) \leq \frac{f(x) + 2f(y)}{3}$
  > Juste : Jensen avec les poids $\frac13$ et $\frac23$, positifs et de somme $1$.
- [ ] $f(x + y) \leq f(x) + f(y)$
  > Faux : poids $1$ et $1$, de somme $2$. Avec $f(t) = t^2 - 1$ et $x = y = 0$ : $f(0) = -1 > -2$.
- [ ] $f(2x - y) \leq 2f(x) - f(y)$
  > Faux : poids $2$ et $-1$, dont un négatif. Avec $f(t) = t^2$, $x = 1$, $y = 0$ : $f(2) = 4 > 2$.
- [ ] $f\left(\frac{x+y}{2}\right) \geq \frac{f(x) + f(y)}{2}$
  > Faux : c'est l'inégalité des fonctions concaves. Pour $f(t) = t^2$, $x = 1$, $y = -1$ : $0 < 1$.
