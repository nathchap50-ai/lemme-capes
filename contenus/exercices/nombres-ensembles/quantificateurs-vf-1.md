---
id: quantificateurs-vf-1
type: vrai-faux
titre: "Trois quantificateurs et un trinôme"
notions: [quantificateurs]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [inversion-quantificateurs]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ \forall z \in \mathbb{R},\ z^2 + xz + y \geq 0$.

## Indices
1. Fixe $x$ : il s'agit de trouver $y$ tel que le trinôme $z \mapsto z^2 + xz + y$ soit positif sur $\mathbb{R}$.
2. Un trinôme de coefficient dominant positif est positif sur $\mathbb{R}$ si son discriminant est négatif ou nul.
3. Le $y$ peut dépendre de $x$.

## Étape clé
Comprendre que $y$ est choisi après $x$, donc peut en dépendre, mais avant $z$, donc ne doit pas dépendre de $z$.

## Corrigé
**Vrai.** Soit $x \in \mathbb{R}$. Posons $y = \frac{x^2}{4}$. Pour tout réel $z$,
$$
z^2 + xz + \frac{x^2}{4} = \left(z + \frac{x}{2}\right)^2 \geq 0 .
$$
L'assertion est donc vraie.

En revanche, $\exists y,\ \forall x,\ \forall z,\ z^2 + xz + y \geq 0$ est fausse : pour $y$ fixé, prenons $z = 1$ et $x = -(y + 2)$ ; on obtient $1 - (y + 2) + y = -1 < 0$.

## Erreurs fréquentes
- Choisir un $y$ qui dépend de $z$.
- Répondre « faux » en pensant qu'aucun $y$ ne convient pour tous les $x$ : l'ordre des quantificateurs autorise $y$ à dépendre de $x$.
