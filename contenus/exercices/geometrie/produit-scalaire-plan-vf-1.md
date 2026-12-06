---
id: produit-scalaire-plan-vf-1
type: vrai-faux
titre: "Simplifier par un vecteur ?"
notions: [produit-scalaire-plan]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [simplification-produit-scalaire]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $\vec u\neq\vec 0$ et $\vec u\cdot\vec v=\vec u\cdot\vec w$, alors $\vec v=\vec w$.

## Indices
1. Écris l'égalité sous la forme $\vec u\cdot(\vec v-\vec w)=0$.
2. Un vecteur orthogonal à $\vec u$ est-il forcément nul ?

## Étape clé
Choisir $\vec v-\vec w$ non nul et orthogonal à $\vec u$.

## Corrigé
**Faux.** En base orthonormée, prenons $\vec u(1,0)$, $\vec v(0,1)$ et $\vec w(0,2)$. Alors $\vec u\cdot\vec v=0=\vec u\cdot\vec w$, mais $\vec v\neq\vec w$.

En général, $\vec u\cdot\vec v=\vec u\cdot\vec w$ équivaut à $\vec u\cdot(\vec v-\vec w)=0$, c'est-à-dire à $\vec v-\vec w$ orthogonal à $\vec u$. On ne peut pas « diviser » par un vecteur.

## Erreurs fréquentes
- Traiter le produit scalaire comme un produit de nombres.
- Confondre avec la propriété vraie : si $\vec u\cdot\vec v=\vec u\cdot\vec w$ pour **tout** $\vec u$, alors $\vec v=\vec w$.
