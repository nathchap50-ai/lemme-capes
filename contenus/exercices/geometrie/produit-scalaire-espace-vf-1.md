---
id: produit-scalaire-espace-vf-1
type: vrai-faux
titre: "Orthogonale à deux droites d'un plan"
notions: [produit-scalaire-espace]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [orthogonale-a-une-seule-droite-du-plan]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si une droite est orthogonale à deux droites distinctes d'un plan, alors elle est orthogonale à ce plan.

## Indices
1. Le critère du cours demande une condition supplémentaire sur les deux droites du plan.
2. Cherche dans un cube deux droites parallèles d'une même face.

## Étape clé
Deux droites distinctes d'un plan peuvent être parallèles.

## Corrigé
**Faux.** Dans un cube $ABCDEFGH$ (face $ABCD$ en bas), la droite $(AB)$ est orthogonale aux droites $(AD)$ et $(BC)$, distinctes et contenues dans le plan $(ABC)$. Pourtant $(AB)$ est elle-même contenue dans ce plan : elle n'y est pas orthogonale (elle n'est pas orthogonale à $(AB)$, par exemple).

Le critère correct exige deux droites **sécantes** du plan : leurs vecteurs directeurs forment alors une base de la direction du plan, et l'orthogonalité à ces deux vecteurs entraîne l'orthogonalité à toute combinaison linéaire.

## Erreurs fréquentes
- Oublier le mot « sécantes » dans l'énoncé du critère.
- Proposer un contre-exemple où les deux droites du plan sont sécantes, qui ne peut pas fonctionner.
