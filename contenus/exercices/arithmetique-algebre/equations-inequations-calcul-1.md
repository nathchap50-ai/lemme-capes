---
id: equations-inequations-calcul-1
type: calcul
titre: "Une équation avec des logarithmes"
notions: [equations-inequations]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'S = \{2\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{R}$ l'équation $\ln(x - 1) + \ln(x + 1) = \ln 3$.

## Indices
1. Détermine d'abord le domaine de définition.
2. Sur ce domaine, $\ln a + \ln b = \ln(ab)$.
3. $\ln$ est injective sur $\mathbb{R}_+^*$.

## Étape clé
Fixer le domaine **avant** de transformer : c'est lui qui élimine une solution parasite.

## Corrigé
L'équation a un sens si $x - 1 > 0$ et $x + 1 > 0$, soit $x > 1$. Pour $x > 1$ :
$$
\ln(x - 1) + \ln(x + 1) = \ln 3 \iff \ln(x^2 - 1) = \ln 3 \iff x^2 - 1 = 3 \iff x^2 = 4.
$$
Les réels vérifiant $x^2 = 4$ sont $2$ et $-2$ ; seul $2$ est dans le domaine. $S = \{2\}$.

## Erreurs fréquentes
- Garder $-2$, pour lequel $\ln(-3)$ n'existe pas.
- Écrire $\ln(x - 1) + \ln(x + 1) = \ln(x^2 - 1)$ sans condition : l'égalité est fausse pour $x < -1$ (le membre de gauche n'est pas défini).
