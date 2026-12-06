---
id: fonctions-affines-lineaires-vf-1
type: vrai-faux
titre: "Trois valeurs proportionnelles suffisent-elles ?"
notions: [fonctions-affines-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [quelques-valeurs-donc-affine]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Justifie.

« Si une fonction $f : \mathbb{R} \to \mathbb{R}$ vérifie $f(2) = 6$, $f(4) = 12$ et $f(6) = 18$, alors $f$ est la fonction linéaire $x \mapsto 3x$. »

## Indices
1. L'hypothèse ne porte que sur trois nombres : que sait-on de $f(0)$ ou de $f(1)$ ?
2. Ajoute à $3x$ une fonction qui s'annule en $2$, $4$ et $6$.

## Étape clé
Construire une fonction qui coïncide avec $x \mapsto 3x$ aux trois points imposés, sans être linéaire : le polynôme $(x-2)(x-4)(x-6)$ s'annule exactement là où il faut.

## Corrigé
**Faux.** Soit $f(x) = 3x + (x-2)(x-4)(x-6)$. Le produit s'annule en $2$, $4$ et $6$, donc $f(2) = 6$, $f(4) = 12$, $f(6) = 18$. Mais $f(0) = 0 + (-2)(-4)(-6) = -48$, alors qu'une fonction linéaire s'annule en $0$ : $f$ n'est pas linéaire (ni même affine, car elle est polynomiale de degré $3$).

**Ce qu'on peut dire.** Si l'on **sait** en plus que $f$ est affine, alors deux valeurs suffisent : la pente est $\frac{12 - 6}{4 - 2} = 3$ et l'ordonnée à l'origine $6 - 3 \times 2 = 0$, donc $f(x) = 3x$. Si l'on sait que $f$ est linéaire, une seule valeur en un point non nul suffit.

## Erreurs fréquentes
- Confondre « les points connus de la courbe sont alignés avec l'origine » et « la courbe est une droite passant par l'origine ».
- Proposer un contre-exemple qui ne vérifie pas les trois valeurs imposées.
