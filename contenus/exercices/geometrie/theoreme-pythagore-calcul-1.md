---
id: theoreme-pythagore-calcul-1
type: calcul
titre: "Diagonale d'un pavé droit, une famille de pavés à diagonale entière"
notions: [theoreme-pythagore]
utilise: [calcul-litteral, divisibilite-division-euclidienne]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '13\ ;\ n^2 + n + 1'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Un pavé droit $ABCDEFGH$ a pour dimensions $AB=3$, $AD=4$ et $AE=12$ (la face $ABCD$ est opposée à $EFGH$, $E$ au-dessus de $A$, $G$ au-dessus de $C$). Calcule la longueur de la diagonale $[AG]$.
2. On remarque que $3$, $4$ et $12 = 3 \times 4$ sont de la forme $n$, $n+1$, $n(n+1)$. Démontre que, pour tout entier $n \geq 1$, le pavé de dimensions $n$, $n+1$ et $n(n+1)$ a une diagonale de longueur entière, que tu exprimeras en fonction de $n$. Démontre enfin qu'aucun pavé dont les trois dimensions sont des entiers impairs n'a une diagonale de longueur entière.

## Indices
1. Le triangle $ACG$ est rectangle : en quel sommet ?
2. Calcule d'abord $AC$ dans la face $ABCD$.
3. Développe $n^2 + (n+1)^2 + n^2(n+1)^2$ et compare au carré de $n^2 + n + 1$. Pour la fin, regarde le reste de la division euclidienne d'un carré par $4$.

## Étape clé
Appliquer deux fois le théorème de Pythagore : dans $ABC$ rectangle en $B$, puis dans $ACG$ rectangle en $C$.

## Corrigé
**1.** Dans le rectangle $ABCD$, le triangle $ABC$ est rectangle en $B$, donc $AC^2=AB^2+BC^2=9+16=25$.

L'arête $[CG]$ est perpendiculaire à la face $ABCD$, donc à la droite $(AC)$ qu'elle contient : le triangle $ACG$ est rectangle en $C$, et
$$
AG^2=AC^2+CG^2=25+144=169,\qquad AG=13.
$$
Plus généralement, la diagonale d'un pavé de dimensions $a,b,c$ vaut $\sqrt{a^2+b^2+c^2}$.

**2.** Par le calcul de la question 1, la diagonale vaut $\sqrt{a^2 + b^2 + c^2}$. Ici
$$
n^2 + (n+1)^2 + n^2(n+1)^2 = n^4 + 2n^3 + 3n^2 + 2n + 1 = (n^2 + n + 1)^2,
$$
comme on le vérifie en développant le carré. La diagonale vaut donc $n^2 + n + 1$ (pour $n = 3$ : $13$). Si $a$, $b$, $c$ sont impairs, chaque carré a pour reste $1$ dans la division par $4$ (car $(2k+1)^2 = 4k(k+1) + 1$), donc $a^2 + b^2 + c^2$ a pour reste $3$ ; or le carré d'un entier a pour reste $0$ ou $1$ ($(2k)^2 = 4k^2$). La diagonale $\sqrt{a^2 + b^2 + c^2}$ ne peut donc pas être entière.

## Erreurs fréquentes
- Affirmer que $ACG$ est rectangle sans le justifier par l'orthogonalité de l'arête $[CG]$ et de la face $ABCD$.
- Additionner les longueurs au lieu de leurs carrés.
