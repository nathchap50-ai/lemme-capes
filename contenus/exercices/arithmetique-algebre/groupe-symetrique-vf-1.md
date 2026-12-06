---
id: groupe-symetrique-vf-1
type: vrai-faux
titre: "Les éléments d'ordre 2 de S_n"
notions: [groupe-symetrique]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 4$. Vrai ou faux : tout élément d'ordre $2$ de $S_n$ est une transposition.

## Indices
1. L'ordre d'un produit de cycles disjoints est le PPCM de leurs longueurs.
2. Cherche un produit de deux transpositions disjointes.

## Étape clé
Le PPCM de plusieurs $2$ vaut $2$.

## Corrigé
**Faux.** $\sigma = (1\ 2)(3\ 4)$ est un produit de deux transpositions à supports disjoints : son ordre est $\operatorname{ppcm}(2, 2) = 2$, et ce n'est pas une transposition (elle déplace quatre éléments ; d'ailleurs $\varepsilon(\sigma) = 1$).

Les éléments d'ordre $2$ sont exactement les produits de $k \geq 1$ transpositions à supports disjoints.
