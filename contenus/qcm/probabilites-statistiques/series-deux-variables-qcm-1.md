---
id: series-deux-variables-qcm-1
notions: [series-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [correlation-nulle-donc-aucun-lien]
origine: lemme
relecture: a-relire
---

## Question
On considère la série double $(-2,4)$, $(-1,1)$, $(0,0)$, $(1,1)$, $(2,4)$. Quelles affirmations sont vraies ?

## Choix
- [x] Le coefficient de corrélation linéaire $r$ est nul.
  > Juste : $\bar x=0$ et $\operatorname{cov}(x,y)=\frac15\sum x_iy_i-\bar x\bar y=\frac15(-8-1+0+1+8)=0$.
- [ ] Comme $r=0$, $x$ et $y$ n'ont aucun lien.
  > Faux : on a exactement $y=x^2$ ; $r$ ne mesure que le lien affine.
- [x] La droite de régression de $y$ en $x$ est horizontale.
  > Juste : sa pente est $\frac{\operatorname{cov}(x,y)}{\sigma_x^2}=0$ ; c'est la droite $y=\bar y=2$.
- [ ] $r=1$, car les points sont exactement sur une courbe.
  > Faux : $|r|=1$ caractérise l'alignement sur une droite, pas sur une courbe quelconque.
