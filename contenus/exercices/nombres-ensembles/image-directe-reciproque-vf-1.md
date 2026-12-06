---
id: image-directe-reciproque-vf-1
type: vrai-faux
titre: "Image de l'image réciproque"
notions: [image-directe-reciproque]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour toute application $f : E \to F$ et toute partie $B$ de $F$, $f(f^{-1}(B)) = B$.

## Indices
1. Un élément de $B$ sans antécédent peut-il être dans $f(f^{-1}(B))$ ?
2. Essaie $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2$ et $B = [-1, 1]$.
3. Quelle hypothèse sur $f$ rendrait l'énoncé vrai ?

## Étape clé
Reconnaître que $f(f^{-1}(B)) = B \cap f(E)$ : on perd les éléments de $B$ qui ne sont pas des images.

## Corrigé
**Faux.** Avec $f(x) = x^2$ et $B = [-1, 1]$ : $f^{-1}(B) = [-1, 1]$ et $f([-1, 1]) = [0, 1] \neq B$.

En général, $f(f^{-1}(B)) = B \cap f(E)$. En effet, $y \in f(f^{-1}(B))$ si et seulement si $y = f(x)$ avec $f(x) \in B$, c'est-à-dire $y \in B$ et $y \in f(E)$. L'égalité $f(f^{-1}(B)) = B$ vaut pour toute partie $B$ si et seulement si $f$ est surjective.

## Erreurs fréquentes
- Croire que $f$ et $f^{-1}$ « s'annulent » comme une fonction et sa réciproque : $f^{-1}(B)$ est une image réciproque, définie même sans bijection.
- Confondre ce résultat avec $A \subset f^{-1}(f(A))$, où l'inclusion est dans l'autre sens.
