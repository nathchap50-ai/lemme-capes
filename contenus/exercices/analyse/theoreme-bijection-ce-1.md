---
id: theoreme-bijection-ce-1
type: contre-exemple
titre: "Une réciproque discontinue"
notions: [theoreme-bijection]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Le théorème de la bijection affirme que la réciproque d'une fonction continue strictement croissante **sur un intervalle** est continue.

Construis une fonction $g$ définie sur une réunion de deux intervalles $D$, continue et strictement croissante sur $D$, telle que $g(D)$ soit un intervalle mais que $g^{-1}$ ne soit pas continue sur $g(D)$.

## Indices
1. Pour que $g(D)$ soit un intervalle, les images des deux morceaux doivent se « recoller ».
2. Prends $D = [0,1] \cup \,]2,3]$ et cherche $g$ affine par morceaux.
3. Essaie $g(x) = x$ sur $[0,1]$ et $g(x) = x - 1$ sur $]2,3]$, puis écris $g^{-1}$.

## Étape clé
Vérifier que $g(D)$ est un intervalle alors que $D$ n'en est pas un : c'est l'ensemble de **départ** qui a un trou, et ce trou devient un saut de $g^{-1}$.

## Corrigé
Soit $D = [0,1] \cup \,]2,3]$ et $g$ définie par $g(x) = x$ pour $x \in [0,1]$, $g(x) = x - 1$ pour $x \in \,]2,3]$.

- *Continuité.* En tout point de $[0,1]$ ou de $]2,3]$, $g$ coïncide au voisinage (dans $D$) avec une fonction affine : elle est continue sur $D$.
- *Stricte croissance.* Elle est strictement croissante sur chaque morceau, et si $x \in [0,1]$, $x' \in \,]2,3]$, alors $g(x) \leq 1 < x' - 1 = g(x')$.
- *Image.* $g([0,1]) = [0,1]$ et $g(\,]2,3]\,) = \,]1,2]$, donc $g(D) = [0,2]$, qui est un intervalle. $g$ est une bijection de $D$ sur $[0,2]$.
- *Réciproque.* $g^{-1}(y) = y$ pour $y \in [0,1]$ et $g^{-1}(y) = y + 1$ pour $y \in \,]1,2]$. En $y = 1$ : $g^{-1}(1) = 1$, mais $\lim_{y \to 1^+} g^{-1}(y) = 2$. Donc $g^{-1}$ n'est pas continue en $1$.

L'hypothèse « $I$ est un intervalle » est donc indispensable à la continuité de la réciproque : dans la preuve, on utilise que $f^{-1}$ est monotone **et** que son image est un intervalle.

## Erreurs fréquentes
- Construire $g$ telle que $g(D)$ ait un trou : alors $g^{-1}$ est définie sur une réunion d'intervalles et elle est souvent continue, ce qui ne répond pas à la question.
- Oublier de vérifier la stricte croissance « à travers » le trou, entre les deux morceaux.
