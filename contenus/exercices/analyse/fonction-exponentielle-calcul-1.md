---
id: fonction-exponentielle-calcul-1
type: calcul
titre: "Une inéquation en exponentielle"
notions: [fonction-exponentielle]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '[0, \ln 2]'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{R}$ l'inéquation $e^{2x} - 3e^x + 2 \leq 0$.

## Indices
1. Écris $e^{2x}$ en fonction de $e^x$.
2. Pose $X = e^x$ : quelle inéquation du second degré obtiens-tu ?
3. Une fois l'encadrement de $X$ trouvé, reviens à $x$ avec la stricte croissance de $\ln$ (ou de $\exp$).

## Étape clé
Le changement d'inconnue $X = e^x$, avec la contrainte $X > 0$, puis le retour à $x$ en respectant le sens des inégalités.

## Corrigé
Pour tout réel $x$, $e^{2x} = (e^x)^2$. En posant $X = e^x > 0$, l'inéquation devient $X^2 - 3X + 2 \leq 0$, soit $(X - 1)(X - 2) \leq 0$, c'est-à-dire $1 \leq X \leq 2$ (un trinôme de coefficient dominant positif est négatif entre ses racines).

Ainsi l'inéquation équivaut à $1 \leq e^x \leq 2$. La fonction $\ln$ étant strictement croissante sur $]0, +\infty[$, cela équivaut à $0 \leq x \leq \ln 2$.

L'ensemble des solutions est $[0, \ln 2]$.

## Erreurs fréquentes
- Écrire $e^{2x} = e^{x^2}$ ou $e^{2x} = 2e^x$.
- Garder la réponse en $X$ ($[1, 2]$) sans revenir à $x$.
- Se tromper de côté pour le signe du trinôme.
