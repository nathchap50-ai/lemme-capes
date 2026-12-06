---
notions: [pgcd-ppcm]
origine: lemme
relecture: a-relire
---

## Définis le PGCD de $a, b \in \mathbb{Z}$ non tous deux nuls {#definition}
Le plus grand élément de l'ensemble (fini, contenant $1$) des diviseurs communs à $a$ et $b$. Par convention, $\operatorname{pgcd}(0, 0) = 0$.

## Caractérise le PGCD par les diviseurs {#caracterisation}
Les diviseurs communs à $a$ et $b$ sont exactement les diviseurs de $\operatorname{pgcd}(a, b)$. Avec les sous-groupes : $a\mathbb{Z} + b\mathbb{Z} = \operatorname{pgcd}(a, b)\,\mathbb{Z}$.

## Si $a = bq + r$, que vaut $\operatorname{pgcd}(a, b)$ ? {#lemme-euclide}
$\operatorname{pgcd}(b, r)$ : les couples $(a, b)$ et $(b, r)$ ont les mêmes diviseurs communs. C'est l'invariant de l'algorithme d'Euclide.

## Relation entre PGCD et PPCM pour $a, b \in \mathbb{N}$ {#produit}
$\operatorname{pgcd}(a, b) \times \operatorname{ppcm}(a, b) = ab$. Faux pour trois entiers : $\operatorname{pgcd}(2, 2, 2) \times \operatorname{ppcm}(2, 2, 2) = 4 \neq 8$.

## Si $d = \operatorname{pgcd}(a, b) \neq 0$, que dire de $a/d$ et $b/d$ ? {#reduction}
Ce sont des entiers premiers entre eux : $a = da'$, $b = db'$ avec $\operatorname{pgcd}(a', b') = 1$.

## « Premiers entre eux dans leur ensemble » et « deux à deux » {#deux-a-deux}
$6, 10, 15$ ont un PGCD égal à $1$, mais $\operatorname{pgcd}(6, 10) = 2$ : ils ne sont pas premiers entre eux deux à deux.
