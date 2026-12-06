---
id: caracterisation-sequentielle-qcm-3
notions: [caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [une-suite-suffit-pour-la-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $g : \mathbb{R} \to \mathbb{R}$ définie par $g(x) = x$ si $x \in \mathbb{Q}$ et $g(x) = 0$ sinon. En quels points $g$ est-elle continue ?

## Choix
- [x] En $0$ seulement.
  > Juste : en $0$, $|g(x)| \leq |x|$. En $a \neq 0$, une suite de rationnels tendant vers $a$ a pour images une suite tendant vers $a$, une suite d'irrationnels a pour images $0$, et $a \neq 0$.
- [ ] En tout rationnel, car $g(x_n) = x_n \to a = g(a)$ pour toute suite de rationnels $x_n \to a$.
  > Faux : la caractérisation exige **toutes** les suites ; une suite d'irrationnels tendant vers $a \neq 0$ donne $g(x_n) = 0 \not\to a$.
- [ ] Nulle part.
  > Faux : en $0$, $|g(x) - g(0)| \leq |x|$ et $g$ est continue.
- [ ] En tout irrationnel, car $g$ y est nulle « autour ».
  > Faux : tout intervalle contient des rationnels, où $g$ n'est pas nulle ; en un irrationnel $a$, une suite de rationnels tendant vers $a$ a des images qui tendent vers $a \neq 0 = g(a)$.
