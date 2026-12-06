---
id: formule-grassmann-vf-1
type: vrai-faux
titre: "Deux plans de R⁴"
notions: [formule-grassmann]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans $\mathbb{R}^4$, deux plans vectoriels ont toujours une intersection non réduite à $\{0\}$.

## Indices
1. Que donne la formule de Grassmann si $\dim(F+G)=4$ ?
2. Essaie avec des plans engendrés par des vecteurs de la base canonique.

## Étape clé
La minoration $\dim(F\cap G)\geq 2+2-4=0$ n'impose rien : le réflexe « deux plans se coupent selon une droite » vient de $\mathbb{R}^3$.

## Corrigé
**Faux.** Soient $F=\operatorname{Vect}(e_1,e_2)$ et $G=\operatorname{Vect}(e_3,e_4)$, où $(e_1,e_2,e_3,e_4)$ est la base canonique de $\mathbb{R}^4$. Un vecteur de $F$ a ses deux dernières coordonnées nulles, un vecteur de $G$ ses deux premières : $F\cap G=\{0\}$, et $\mathbb{R}^4=F\oplus G$.

Ce qui est vrai : dans $\mathbb{R}^3$, $\dim(F\cap G)\geq 2+2-3=1$, deux plans vectoriels se coupent toujours au moins selon une droite.

## Erreurs fréquentes
- Transposer à $\mathbb{R}^4$ l'intuition de l'espace usuel.
