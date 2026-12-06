---
id: formule-du-binome-calcul-1
type: calcul
titre: "Somme des termes d'indice pair"
notions: [formule-du-binome]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '32896'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $\displaystyle S=\sum_{j=0}^{4}\binom{8}{2j}3^{2j}=\binom80+\binom82 3^2+\binom84 3^4+\binom86 3^6+\binom88 3^8$ sans calculer les cinq termes.

## Indices
1. Développe $(1+3)^8$ et $(1-3)^8$ par la formule du binôme.
2. Dans la somme des deux développements, que deviennent les termes d'indice impair ?

## Étape clé
Remarquer que $(1+x)^n+(1-x)^n=2\sum_{k\text{ pair}}\binom nk x^k$ : les termes impairs se compensent.

## Corrigé
Par la formule du binôme dans $\mathbb{R}$ (où tous les éléments commutent),
$$
(1+3)^8=\sum_{k=0}^{8}\binom8k3^k\qquad\text{et}\qquad(1-3)^8=\sum_{k=0}^{8}\binom8k(-1)^k3^k.
$$
En ajoutant, les termes d'indice $k$ impair s'annulent et ceux d'indice pair sont doublés :
$$
4^8+(-2)^8=2\sum_{j=0}^{4}\binom{8}{2j}3^{2j}=2S.
$$
Donc $S=\dfrac{65\,536+256}{2}=32\,896$.

Contrôle : $1+28\times 9+70\times 81+28\times 729+6561=1+252+5670+20\,412+6561=32\,896$.

## Erreurs fréquentes
- Écrire $(1-3)^8=-2^8$ : la puissance est paire, donc $(-2)^8=256>0$.
- Oublier de diviser par $2$.
