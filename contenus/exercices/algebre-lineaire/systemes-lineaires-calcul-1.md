---
id: systemes-lineaires-calcul-1
type: calcul
titre: "Un système de rang 2"
notions: [systemes-lineaires]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '\{(5-5t,\ 3t-2,\ t),\ t\in\mathbb{R}\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{R}^3$ le système
$$
\begin{cases}x+2y-z=1\\2x+3y+z=4\\3x+5y=5.\end{cases}
$$

## Indices
1. Compare la troisième équation à la somme des deux premières.
2. Après élimination, il reste deux équations : prends $z$ comme paramètre.

## Étape clé
Constater que $L_3=L_1+L_2$, second membre compris : le système est compatible et se réduit à deux équations.

## Corrigé
$L_3\leftarrow L_3-L_1-L_2$ donne $0=5-1-4=0$ : la troisième équation est conséquence des deux autres. $L_2\leftarrow L_2-2L_1$ donne $-y+3z=2$, donc $y=3z-2$. Puis $x=1-2y+z=1-6z+4+z=5-5z$. En posant $z=t$ :
$$
\mathcal{S}=\{(5-5t,\ 3t-2,\ t),\ t\in\mathbb{R}\}.
$$
**Vérification** dans la deuxième équation : $2(5-5t)+3(3t-2)+t=10-10t+9t-6+t=4$. L'ensemble des solutions est la droite passant par $(5,-2,0)$ et dirigée par $(-5,3,1)$ ; les vecteurs $t(-5,3,1)$ sont exactement les solutions du système homogène associé.

## Erreurs fréquentes
- Conclure à une solution unique parce qu'il y a autant d'équations que d'inconnues.
