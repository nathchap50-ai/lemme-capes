---
id: extremum-local-qcm-2
notions: [extremum-local]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [extremum-au-bord-derivee-nulle]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : [0,2] \to \mathbb{R}$ dérivable sur $[0,2]$ (dérivée à gauche en $2$), qui atteint son maximum global en $2$. Que peux-tu affirmer sur $f'(2)$ ?

## Choix
- [ ] $f'(2) = 0$.
  > Faux : $2$ n'est pas intérieur à $[0,2]$. Contre-exemple : $f(x) = x$, maximum en $2$ et $f'(2) = 1$.
- [x] $f'(2) \geq 0$.
  > Juste : pour $x < 2$, $\frac{f(x)-f(2)}{x-2} \geq 0$ (numérateur $\leq 0$, dénominateur $< 0$) ; on passe à la limite quand $x \to 2^-$.
- [ ] $f'(2) \leq 0$.
  > Faux : c'est le signe obtenu pour un maximum à l'extrémité **gauche**. Ici, $f(x) = x$ donne $f'(2) = 1 > 0$.
- [ ] On ne peut rien dire.
  > Faux : la demi-limite des taux d'accroissement à gauche donne une inégalité, même si elle ne donne pas l'égalité.
