---
id: elements-propres-vf-1
type: vrai-faux
titre: "Valeurs propres d'une somme"
notions: [elements-propres]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [vp-somme-produit]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $\lambda$ est valeur propre de $A\in\mathcal{M}_n(\mathbb{R})$ et $\mu$ valeur propre de $B\in\mathcal{M}_n(\mathbb{R})$, alors $\lambda+\mu$ est valeur propre de $A+B$.

## Indices
1. Les vecteurs propres associés n'ont aucune raison d'être les mêmes.
2. Essaie avec deux matrices diagonales de taille $2$.

## Étape clé
L'argument « $(A+B)X=(\lambda+\mu)X$ » suppose un vecteur propre **commun**.

## Corrigé
**Faux.** $A=\operatorname{diag}(1,0)$ a la valeur propre $1$, $B=\operatorname{diag}(0,1)$ aussi, mais $A+B=I_2$ n'a que la valeur propre $1$, et non $2$.

Ce qui est vrai : si $X$ est vecteur propre **à la fois** de $A$ (pour $\lambda$) et de $B$ (pour $\mu$), alors $(A+B)X=(\lambda+\mu)X$.

## Erreurs fréquentes
- Écrire $(A+B)X=AX+BX=\lambda X+\mu X$ avec le même $X$ sans le justifier.
