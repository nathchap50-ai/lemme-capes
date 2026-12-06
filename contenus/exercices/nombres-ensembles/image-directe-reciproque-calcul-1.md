---
id: image-directe-reciproque-calcul-1
type: calcul
titre: "Image d'un intervalle par une fonction non monotone"
notions: [image-directe-reciproque]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [image-par-les-bornes]
reponse: '[-1, 3]'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2 - 2x$. Détermine $f([0, 3])$, puis $f^{-1}([0, 3])$.

## Indices
1. Écris $f(x)$ sous forme canonique.
2. Étudie les variations de $f$ sur $[0, 1]$ et sur $[1, 3]$.
3. Pour l'image réciproque, résous la double inégalité $0 \leq (x - 1)^2 - 1 \leq 3$.

## Étape clé
Découper $[0, 3]$ selon les variations de $f$ : le minimum est atteint en $1$, à l'intérieur.

## Corrigé
$f(x) = (x - 1)^2 - 1$. Sur $[0, 1]$, $f$ est continue et décroissante de $f(0) = 0$ à $f(1) = -1$ : $f([0, 1]) = [-1, 0]$. Sur $[1, 3]$, elle est continue et croissante de $-1$ à $f(3) = 3$ : $f([1, 3]) = [-1, 3]$. Donc
$$
f([0, 3]) = [-1, 0] \cup [-1, 3] = [-1, 3].
$$

**Image réciproque.** $0 \leq (x - 1)^2 - 1 \leq 3 \iff 1 \leq (x - 1)^2 \leq 4 \iff 1 \leq |x - 1| \leq 2$, d'où
$$
f^{-1}([0, 3]) = [-1, 0] \cup [2, 3].
$$
Contrôle : $f(-1) = 3$, $f(0) = 0$, $f(2) = 0$, $f(3) = 3$.

## Erreurs fréquentes
- Répondre $[f(0), f(3)] = [0, 3]$ en oubliant le minimum en $1$.
- Confondre $f([0, 3])$ et $f^{-1}([0, 3])$.
