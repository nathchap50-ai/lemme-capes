---
id: loi-uniforme-continue-vf-1
type: vrai-faux
titre: "Somme de deux variables uniformes"
notions: [loi-uniforme-continue]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [somme-uniformes-uniforme]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $[0,1]$. On admet que, pour toute partie $D$ du carré $[0,1]^2$ délimitée par des segments, $P\big((X,Y)\in D\big)$ est égale à l'aire de $D$. Vrai ou faux : $X+Y$ suit la loi uniforme sur $[0,2]$.

## Indices
1. Si $X+Y$ était uniforme sur $[0,2]$, que vaudrait $P(X+Y\leq\frac12)$ ?
2. Dessine la région $\{(x,y)\in[0,1]^2 : x+y\leq\frac12\}$.

## Étape clé
Calculer une probabilité comme une aire, et la comparer à la valeur qu'imposerait l'uniformité.

## Corrigé
**Faux.** Si $X+Y$ suivait $\mathcal{U}([0,2])$, on aurait $P(X+Y\leq\frac12)=\frac{1/2}{2}=\frac14$. Or la région $\{(x,y)\in[0,1]^2 : x+y\leq\frac12\}$ est le triangle de sommets $(0,0)$, $(\frac12,0)$, $(0,\frac12)$, d'aire $\frac12\cdot\frac12\cdot\frac12=\frac18$. Donc $P(X+Y\leq\frac12)=\frac18\neq\frac14$.

En réalité, $X+Y$ a une densité « en triangle », nulle hors de $[0,2]$ et maximale en $1$ : les sommes proches de $1$ sont plus probables, comme pour la somme de deux dés.

## Erreurs fréquentes
- Croire qu'une somme de variables uniformes reste uniforme parce que chaque terme l'est.
