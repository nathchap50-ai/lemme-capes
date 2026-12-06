---
id: bases-orthonormees-vf-1
type: vrai-faux
titre: "Les familles orthogonales sont-elles libres ?"
notions: [bases-orthonormees]
geste: verifier-hypotheses
difficulte: 1
duree: 4
profils: []
confusions: [famille-orthogonale-toujours-libre]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un espace préhilbertien réel, toute famille orthogonale est libre.

## Indices
1. Quel vecteur est orthogonal à tous les autres ?
2. Une famille contenant ce vecteur peut-elle être libre ?

## Étape clé
Le vecteur nul est orthogonal à tout vecteur.

## Corrigé
**Faux.** Dans $\mathbb{R}^2$ usuel, la famille $\big((1,0),(0,0)\big)$ est orthogonale, puisque $\langle(1,0),(0,0)\rangle=0$, mais elle est liée : $0\cdot(1,0)+1\cdot(0,0)=0$.

L'énoncé correct suppose les vecteurs non nuls ; une famille orthonormée, dont les vecteurs sont de norme $1$, est toujours libre.

## Erreurs fréquentes
- Répondre « vrai » en pensant aux familles orthonormées.
- Chercher un contre-exemple compliqué alors que le vecteur nul suffit.
