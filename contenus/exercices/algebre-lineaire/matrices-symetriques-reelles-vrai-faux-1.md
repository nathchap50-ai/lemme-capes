---
id: matrices-symetriques-reelles-vrai-faux-1
type: vrai-faux
titre: "Réciproque du théorème spectral"
notions: [matrices-symetriques-reelles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: [capes-ext-bac3-2027]
confusions: [diagonalisable-donc-symetrique]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A\in\mathcal{M}_n(\mathbb{R})$ s'écrit $A=ODO^{\top}$ avec $O$ orthogonale et $D$ diagonale réelle, alors $A$ est symétrique.

## Indices
1. Calcule $A^{\top}$ avec la règle $(MN)^{\top}=N^{\top}M^{\top}$.

## Étape clé
$D^{\top}=D$ et $(O^{\top})^{\top}=O$.

## Corrigé
**Vrai.** $A^{\top}=(ODO^{\top})^{\top}=(O^{\top})^{\top}D^{\top}O^{\top}=ODO^{\top}=A$.

Avec le théorème spectral, on obtient : une matrice réelle est symétrique si et seulement si elle est diagonalisable dans une base orthonormée.

## Erreurs fréquentes
- En déduire qu'une matrice diagonalisable est symétrique : l'orthogonalité de $O$ est indispensable. Avec $A=PDP^{-1}$ quelconque, $A^{\top}=(P^{-1})^{\top}DP^{\top}$ n'a pas de raison d'être égale à $A$.
