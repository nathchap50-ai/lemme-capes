---
id: homotheties-projections-symetries-vf-1
type: vrai-faux
titre: "Composer deux projections"
notions: [homotheties-projections-symetries]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [composee-projections]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : la composée de deux projections de $\mathbb{R}^2$ est une projection.

## Indices
1. Prends deux projections sur des droites différentes.
2. Essaie $p(x,y)=(x,0)$ et $q(x,y)=\big(\frac{x+y}{2},\frac{x+y}{2}\big)$, puis calcule $(p\circ q)^2$.

## Étape clé
Calculer explicitement $r=p\circ q$, puis comparer $r\circ r$ et $r$.

## Corrigé
**Faux.** Soient $p(x,y)=(x,0)$ et $q(x,y)=\big(\frac{x+y}{2},\frac{x+y}{2}\big)$. On vérifie $q\circ q=q$ : $q\big(\frac{x+y}{2},\frac{x+y}{2}\big)=\big(\frac{x+y}{2},\frac{x+y}{2}\big)$. Ce sont deux projections. Posons $r=p\circ q$ :
$$
r(x,y)=\left(\frac{x+y}{2},\ 0\right),\qquad r\circ r(x,y)=r\left(\frac{x+y}{2},0\right)=\left(\frac{x+y}{4},\ 0\right).
$$
Pour $(x,y)=(1,0)$, $r(1,0)=(\frac12,0)$ et $r\circ r(1,0)=(\frac14,0)$ : $r\circ r\neq r$.

Ce qui est vrai : si $p\circ q=q\circ p$, alors $(p\circ q)^2=p^2\circ q^2=p\circ q$, et $p\circ q$ est une projection.

## Erreurs fréquentes
- « Vérifier » sur un exemple où les deux projections commutent (par exemple deux projections sur des axes de coordonnées).
