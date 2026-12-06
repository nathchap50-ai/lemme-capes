---
notions: [image-directe-reciproque]
origine: lemme
relecture: a-relire
---

## Définir l'image directe $f(A)$ et l'image réciproque $f^{-1}(B)$ {#definitions}
$f(A) = \{f(x) \mid x \in A\}$ ; $f^{-1}(B) = \{x \in E \mid f(x) \in B\}$. L'image réciproque existe pour **toute** application, bijective ou non.

## Image réciproque et opérations ensemblistes {#reciproque-operations}
$f^{-1}$ respecte tout : $f^{-1}(B \cup B') = f^{-1}(B) \cup f^{-1}(B')$, $f^{-1}(B \cap B') = f^{-1}(B) \cap f^{-1}(B')$, $f^{-1}(F \setminus B) = E \setminus f^{-1}(B)$.

## Image directe d'une intersection {#directe-intersection}
Seulement $f(A \cap A') \subset f(A) \cap f(A')$ ; égalité pour tous $A, A'$ si et seulement si $f$ est injective. Contre-exemple : $x \mapsto x^2$, $A = \{-1\}$, $A' = \{1\}$.

## Comparer $A$ et $f^{-1}(f(A))$, $B$ et $f(f^{-1}(B))$ {#composees}
$A \subset f^{-1}(f(A))$ (égalité si $f$ injective) ; $f(f^{-1}(B)) = B \cap f(E) \subset B$ (égalité si $f$ surjective).

## $f(x) = x^2$ : calculer $f([-1, 2])$ et $f^{-1}([1, 4])$ {#exemple}
$f([-1, 2]) = [0, 4]$ (et non $[1, 4]$) ; $f^{-1}([1, 4]) = [-2, -1] \cup [1, 2]$.
