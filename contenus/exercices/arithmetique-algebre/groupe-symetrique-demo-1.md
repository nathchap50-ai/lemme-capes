---
id: groupe-symetrique-demo-1
type: demonstration
titre: "Les transpositions (1 k) engendrent S_n"
notions: [groupe-symetrique]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [composition-gauche-droite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 2$. On admet que toute permutation de $S_n$ est un produit de transpositions. Montre que toute permutation est un produit de transpositions de la forme $(1\ k)$, $2 \leq k \leq n$.

## Indices
1. Il suffit d'écrire chaque transposition $(a\ b)$ comme produit de transpositions $(1\ k)$.
2. Si $a = 1$ ou $b = 1$, il n'y a rien à faire.
3. Sinon, calcule $(1\ a)(1\ b)(1\ a)$ en suivant l'image de $a$, de $b$, de $1$ et d'un autre élément.

## Étape clé
Vérifier l'égalité $(a\ b) = (1\ a)(1\ b)(1\ a)$ pour $a, b, 1$ distincts, en appliquant les transpositions de droite à gauche.

## Corrigé
Soit $(a\ b)$ une transposition. Si $1 \in \{a, b\}$, elle est déjà de la forme voulue. Sinon $1$, $a$, $b$ sont distincts, et montrons $(a\ b) = (1\ a)(1\ b)(1\ a)$ en appliquant de droite à gauche :
- $a \mapsto 1 \mapsto b \mapsto b$ ;
- $b \mapsto b \mapsto 1 \mapsto a$ ;
- $1 \mapsto a \mapsto a \mapsto 1$ ;
- tout autre $c$ est fixé par les trois transpositions.

C'est bien $(a\ b)$. Toute permutation étant un produit de transpositions, et chaque transposition un produit de transpositions $(1\ k)$, toute permutation est un produit de transpositions $(1\ k)$.
