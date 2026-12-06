---
id: courbes-parametrees-qcm-1
notions: [courbes-parametrees]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : t \mapsto (x(t), y(t))$ un arc de classe $C^\infty$ et $t_0$ tel que $f'(t_0) = \vec 0$. Que peut-on affirmer ?

## Choix
- [ ] La courbe n'a pas de tangente en $M(t_0)$.
  > Faux : $t \mapsto (t^2, t^3)$ a un point stationnaire en $0$, et l'axe des abscisses y est tangent (pente des sécantes $t \to 0$).
- [ ] $M(t_0)$ est un point de rebroussement.
  > Faux : pour $t \mapsto (t^3, t^5)$, $p = 3$ et $q = 5$ sont impairs : c'est un point d'inflexion.
- [x] On ne peut pas conclure sans étudier les dérivées d'ordre supérieur.
  > Juste : il faut déterminer $p$ et $q$ (s'ils existent) ; la nature du point dépend de leurs parités.
- [ ] Le support de la courbe ne peut pas être une droite.
  > Faux : $t \mapsto (t^3, t^3)$ a un point stationnaire en $0$ et son support est la droite $y = x$.
