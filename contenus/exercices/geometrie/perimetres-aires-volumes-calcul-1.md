---
id: perimetres-aires-volumes-calcul-1
type: calcul
titre: "Boule inscrite dans un cube"
notions: [perimetres-aires-volumes]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '\frac{\pi}{6}'
origine: lemme
relecture: a-relire
---

## Énoncé
Une boule est inscrite dans un cube d'arête $6$ (elle est tangente aux six faces). Calcule le rapport $\frac{\text{volume de la boule}}{\text{volume du cube}}$.

## Indices
1. Quel est le rayon de la boule ?
2. Le résultat ne dépend pas de l'arête : pourquoi ?

## Étape clé
Le diamètre de la boule est égal à l'arête du cube, donc $R=3$.

## Corrigé
La boule touche deux faces opposées du cube, distantes de $6$ : son diamètre vaut $6$ et son rayon $R=3$. Alors
$$
V_{\text{boule}}=\frac43\pi\times 3^3=36\pi,\qquad V_{\text{cube}}=6^3=216,\qquad\frac{V_{\text{boule}}}{V_{\text{cube}}}=\frac{36\pi}{216}=\frac{\pi}{6}\approx 0{,}52.
$$
Le rapport ne dépend pas de l'arête : avec une arête $a$, il vaut $\frac{\frac43\pi(a/2)^3}{a^3}=\frac\pi6$, car les deux volumes sont multipliés par $k^3$ dans un agrandissement de rapport $k$.

## Erreurs fréquentes
- Prendre $R=6$ (l'arête) au lieu du rayon.
- Utiliser l'aire de la sphère $4\pi R^2$ au lieu du volume de la boule.
