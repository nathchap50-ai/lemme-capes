---
id: moindres-carres-qcm-1
notions: [moindres-carres]
geste: rappeler
difficulte: 1
duree: 2
confusions: [regression-y-en-x-et-x-en-y]
origine: lemme
relecture: a-relire
---

## Question
Pour une série double $(x_i,y_i)$ avec $\sigma_x>0$, quelles affirmations sur la droite de régression de $y$ en $x$ par la méthode des moindres carrés sont vraies ?

## Choix
- [x] Son coefficient directeur est $\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$.
  > Juste : c'est la valeur de $a$ qui réalise le minimum de $S(a,b)=\sum(y_i-ax_i-b)^2$.
- [x] Elle passe par le point moyen $G(\bar x,\bar y)$.
  > Juste : $\hat b=\bar y-\hat a\bar x$.
- [ ] Son coefficient directeur est $\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$.
  > Faux : c'est le coefficient de corrélation $r$, toujours dans $[-1,1]$.
- [ ] Elle minimise la somme des carrés des distances des points à la droite.
  > Faux : elle minimise la somme des carrés des écarts **verticaux** $y_i-(ax_i+b)$.
