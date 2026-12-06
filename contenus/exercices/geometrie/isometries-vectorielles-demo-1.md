---
id: isometries-vectorielles-demo-1
type: demonstration
titre: "Valeurs propres et stabilité de l'orthogonal"
notions: [isometries-vectorielles]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un espace euclidien et $f\in O(E)$.

1. Démontre que les seules valeurs propres réelles possibles de $f$ sont $1$ et $-1$.
2. Démontre que si un sous-espace $F$ est stable par $f$, alors $F^\perp$ l'est aussi.

## Indices
1. Si $f(x)=\lambda x$ avec $x\neq 0$, compare les normes.
2. Montre d'abord que $f(F)=F$, puis utilise la conservation du produit scalaire.

## Étape clé
$f$ est injective, donc $f_{|F}$ est une bijection de $F$ sur $F$.

## Corrigé
1. Si $f(x)=\lambda x$ avec $x\neq 0$, alors $\|x\|=\|f(x)\|=|\lambda|\,\|x\|$, donc $|\lambda|=1$ et $\lambda\in\{-1,1\}$.

2. $f$ conserve la norme, donc est injective. Sa restriction à $F$ est un endomorphisme injectif de $F$, de dimension finie : elle est bijective, et $f(F)=F$.

Soit $y\in F^\perp$ et $x\in F$. Il existe $x'\in F$ tel que $x=f(x')$. Comme $f$ conserve le produit scalaire,
$$
\langle f(y),x\rangle=\langle f(y),f(x')\rangle=\langle y,x'\rangle=0.
$$
Donc $f(y)\in F^\perp$ : $F^\perp$ est stable par $f$.

## Erreurs fréquentes
- Écrire $\langle f(y),x\rangle=\langle y,x\rangle$, qui confond $f$ avec l'identité.
- Oublier de justifier que tout $x\in F$ est l'image d'un élément de $F$.
