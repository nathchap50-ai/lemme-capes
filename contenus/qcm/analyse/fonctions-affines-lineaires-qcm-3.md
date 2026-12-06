---
id: fonctions-affines-lineaires-qcm-3
notions: [fonctions-affines-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [quelques-valeurs-donc-affine]
origine: lemme
relecture: a-relire
---

## Question
Une fonction $f : \mathbb{R} \to \mathbb{R}$ vérifie $f(0) = 0$. Laquelle de ces informations supplémentaires suffit à conclure que $f$ est linéaire ?

## Choix
- [ ] $f(1) = 2$, $f(2) = 4$ et $f(3) = 6$.
  > Faux : des valeurs alignées en quelques points ne décrivent pas $f$ partout. $f(x) = 2x + x(x-1)(x-2)(x-3)$ convient et n'est pas linéaire ($f(4) = 32$).
- [x] Pour tous réels $k$ et $x$, $f(kx) = kf(x)$.
  > Juste : avec $x = 1$, $f(k) = kf(1)$ pour tout réel $k$.
- [ ] La courbe de $f$ passe par l'origine.
  > Faux : c'est seulement $f(0) = 0$ ; $x \mapsto x^2$ est un contre-exemple.
- [ ] $f$ est strictement croissante.
  > Faux : $x \mapsto x^3$ est strictement croissante, nulle en $0$, et n'est pas linéaire.
