---
id: developpements-limites-qcm-2
notions: [developpements-limites]
geste: rappeler
difficulte: 2
duree: 3
confusions: [deriver-un-dl]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sont vraies ?

## Choix
- [x] Si $f$ est paire et admet un DL d'ordre $n$ en $0$, les coefficients d'indice impair de ce DL sont nuls.
  > Juste : $f(x) = f(-x)$ donne deux DL du même ordre ; par unicité, $c_k = (-1)^k c_k$.
- [ ] Si $f$ est dérivable sur $\mathbb{R}$ et admet un DL d'ordre $n \geq 1$ en $0$, on obtient un DL d'ordre $n-1$ de $f'$ en dérivant terme à terme.
  > Faux : $f(x) = x^3\sin\frac1x$ ($f(0) = 0$) est dérivable sur $\mathbb{R}$ et vérifie $f(x) = o(x^2)$, mais $\frac{f'(x)}{x} = 3x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.
- [x] Si $f$ est dérivable sur un intervalle contenant $0$ et si $f'$ admet un DL d'ordre $n$ en $0$, on obtient un DL d'ordre $n+1$ de $f$ en intégrant terme à terme et en ajoutant $f(0)$.
  > Juste : c'est le théorème de primitivation des DL, conséquence des accroissements finis.
- [ ] Deux fonctions qui ont, en $0$, les mêmes DL à tout ordre sont égales au voisinage de $0$.
  > Faux : $x \mapsto e^{-1/x^2}$ (prolongée par $0$) et la fonction nulle ont les mêmes DL (tous nuls) en $0$.
