---
id: familles-generatrices-qcm-2
notions: [familles-generatrices]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $u$ et $v$ deux vecteurs non colinéaires d'un $\mathbb{R}$-espace vectoriel. Quels sous-espaces sont égaux à $\operatorname{Vect}(u,v)$ ?

## Choix
- [x] $\operatorname{Vect}(u+v,\,u-v)$
  > Juste : $u+v$ et $u-v$ sont dans $\operatorname{Vect}(u,v)$, et réciproquement $u=\frac12\big((u+v)+(u-v)\big)$, $v=\frac12\big((u+v)-(u-v)\big)$.
- [ ] $\operatorname{Vect}(u+v)$
  > Faux : c'est une droite, alors que $\operatorname{Vect}(u,v)$ est un plan puisque $u$ et $v$ ne sont pas colinéaires.
- [x] $\operatorname{Vect}(u,\,v,\,u+v)$
  > Juste : on peut retirer $u+v$, qui est combinaison linéaire de $u$ et $v$.
- [ ] $\operatorname{Vect}(u+v,\,2u+2v)$
  > Faux : $2u+2v=2(u+v)$, ce sous-espace est la droite $\operatorname{Vect}(u+v)$.
- [x] $\operatorname{Vect}(u,\,v+3u)$
  > Juste : remplacer $v$ par $v+3u$ ne change pas le sous-espace engendré.
