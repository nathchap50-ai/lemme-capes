---
id: caracterisation-sequentielle-qcm-1
notions: [caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [une-suite-suffit-pour-la-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x) = \cos\left(\frac{1}{x}\right)$ sur $\mathbb{R}^*$ et $x_n = \frac{1}{2n\pi}$ pour $n \geq 1$. On a $x_n \to 0$ et $f(x_n) = 1$. Qu'est-ce que cette seule information permet de conclure ?

## Choix
- [ ] On peut conclure que $f$ tend vers $1$ en $0$.
  > Faux : une seule suite ne suffit pas. Avec $y_n = \frac{1}{(2n+1)\pi}$, $f(y_n) = -1$.
- [ ] On peut conclure que $f$ n'a pas de limite en $0$.
  > Faux : une seule suite ne permet pas de conclure à la non-existence ; il faut une deuxième suite donnant une autre limite. (La conclusion est vraie, mais elle ne découle pas de l'information donnée.)
- [x] On peut conclure que, si $f$ a une limite en $0$, cette limite vaut $1$.
  > Juste : par le sens direct de la caractérisation séquentielle, la limite éventuelle est la limite de $(f(x_n))$.
- [ ] On peut conclure que $f$ se prolonge par continuité en $0$ en posant $f(0) = 1$.
  > Faux : il faudrait savoir que $f$ tend vers $1$ en $0$, ce que l'information ne donne pas (et qui est d'ailleurs faux).
