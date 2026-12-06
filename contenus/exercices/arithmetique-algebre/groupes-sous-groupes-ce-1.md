---
id: groupes-sous-groupes-ce-1
type: contre-exemple
titre: "Une seule condition ne suffit pas"
notions: [groupes-sous-groupes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [sous-groupe-stabilite-seule]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne, dans le groupe $(\mathbb{Z}, +)$ :
1. une partie non vide, stable par addition, qui n'est pas un sous-groupe ;
2. une partie non vide, stable par passage à l'opposé, qui n'est pas un sous-groupe.

## Indices
1. Pense à $\mathbb{N}$.
2. Une partie finie symétrique par rapport à $0$, autre que $\{0\}$, peut-elle être stable par addition ?

## Étape clé
Chaque exemple doit vérifier une condition et en faire tomber une autre : on vérifie les deux.

## Corrigé
1. $\mathbb{N}$ : non vide, et la somme de deux entiers naturels est un entier naturel. Mais $1 \in \mathbb{N}$ et $-1 \notin \mathbb{N}$ : pas de stabilité par opposé.
2. $\{-1, 0, 1\}$ : non vide, et $-(-1) = 1$, $-0 = 0$, $-1$ y sont. Mais $1 + 1 = 2$ n'y est pas : pas de stabilité par addition.

C'est pourquoi la caractérisation d'un sous-groupe réunit les deux conditions : $H \neq \emptyset$ et $x - y \in H$ pour tous $x, y \in H$.
