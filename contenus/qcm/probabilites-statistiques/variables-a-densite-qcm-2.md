---
id: variables-a-densite-qcm-2
notions: [variables-a-densite]
geste: rappeler
difficulte: 1
duree: 2
confusions: [densite-lue-comme-probabilite, probabilite-nulle-donc-impossible]
origine: lemme
relecture: a-relire
---

## Question
$X$ est une variable aléatoire de densité $f$. Quelles affirmations sont vraies ?

## Choix
- [x] $f$ peut prendre des valeurs strictement supérieures à $1$.
  > Juste : la densité de $\mathcal{U}([0,\frac12])$ vaut $2$ sur $[0,\frac12]$.
- [x] Pour tout réel $a$, $P(X=a)=0$.
  > Juste : $P(X=a)=\int_a^af(t)\,\mathrm{d}t=0$.
- [ ] Pour tout réel $x$, $f(x)=P(X=x)$.
  > Faux : $P(X=x)=0$ alors que $f(x)$ peut être non nul ; ce sont les intégrales de $f$ qui sont des probabilités.
- [x] Pour $a<b$, $P(a<X<b)=P(a\leq X\leq b)$.
  > Juste : les bornes ont une probabilité nulle.
