---
id: tangente-approximation-affine-qcm-2
notions: [tangente-approximation-affine]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [tangente-un-seul-point-commun]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ dérivable sur $\mathbb{R}$ et $T$ sa tangente au point d'abscisse $a$. Quelles affirmations sont vraies en général ?

## Choix
- [ ] $T$ et la courbe de $f$ n'ont qu'un point commun.
  > Faux : la tangente en $1$ à $y = x^3$, d'équation $y = 3x - 2$, recoupe la courbe en $x = -2$. Et la tangente à une droite est la droite elle-même.
- [ ] Au voisinage de $a$, la courbe de $f$ reste d'un même côté de $T$.
  > Faux : en $0$, la courbe de $x \mapsto x^3$ traverse sa tangente (l'axe des abscisses). C'est vrai si $f$ est convexe ou concave au voisinage de $a$.
- [x] $f(a + h) - \big(f(a) + f'(a)h\big)$ est négligeable devant $h$ quand $h \to 0$.
  > Juste : c'est la définition même de la dérivabilité, écrite sous forme d'approximation affine.
- [x] Le coefficient directeur de $T$ est la limite des coefficients directeurs des sécantes passant par $(a, f(a))$ et $(x, f(x))$ quand $x \to a$.
  > Juste : ces coefficients sont les taux d'accroissement $\frac{f(x) - f(a)}{x - a}$, de limite $f'(a)$.
