---
id: extremum-local-calcul-1
type: calcul
titre: "Extremums globaux sur un segment"
notions: [extremum-local]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: [extremum-au-bord-derivee-nulle]
reponse: '\max_{[0,3]} f = 9 \text{ (en } 3\text{)},\quad \min_{[0,3]} f = 0 \text{ (en } 0\text{)}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : [0,3] \to \mathbb{R}$, $f(x) = 2x^3 - 9x^2 + 12x$.

1. Détermine les points critiques de $f$ dans $]0,3[$ et leur nature.
2. Justifie que $f$ admet un maximum et un minimum sur $[0,3]$, puis détermine-les.

## Indices
1. Factorise $f'(x)$ : ses racines sont des entiers.
2. Un tableau de signes de $f'$ donne la nature des points critiques.
3. Les extremums globaux sur un segment se cherchent aussi aux extrémités.

## Étape clé
Comparer les valeurs aux points critiques **et** en $0$ et $3$ : ici, les deux extremums globaux sont atteints aux bords, où la dérivée ne s'annule pas.

## Corrigé
**1.** $f$ est polynomiale, dérivable sur $[0,3]$, et $f'(x) = 6x^2 - 18x + 12 = 6(x-1)(x-2)$. Les points critiques dans $]0,3[$ sont $1$ et $2$.

$f' > 0$ sur $[0,1[$, $f' < 0$ sur $]1,2[$, $f' > 0$ sur $]2,3]$. Donc $f$ est strictement croissante sur $[0,1]$, strictement décroissante sur $[1,2]$, strictement croissante sur $[2,3]$ : maximum local en $1$, avec $f(1) = 5$, et minimum local en $2$, avec $f(2) = 16 - 36 + 24 = 4$.

**2.** $f$ est continue sur le segment $[0,3]$, donc bornée et atteint ses bornes. Un extremum global est atteint soit en un point intérieur, qui est alors un point critique (condition nécessaire, $f$ étant dérivable), soit en $0$ ou $3$. On compare :
$$
f(0) = 0, \quad f(1) = 5, \quad f(2) = 4, \quad f(3) = 54 - 81 + 36 = 9.
$$
Le maximum de $f$ sur $[0,3]$ vaut $9$, atteint en $3$ ; le minimum vaut $0$, atteint en $0$. Les extremums locaux en $1$ et $2$ ne sont pas globaux.

## Erreurs fréquentes
- Annoncer le maximum $5$ en $1$ sans regarder $f(3)$.
- Écrire $f'(3) = 0$ « puisque $3$ est un maximum » : $f'(3) = 54 - 54 + 12 = 12$.
