---
notions: [produit-scalaire-abstrait]
origine: lemme
relecture: a-relire
---

## Les quatre propriétés d'un produit scalaire réel {#definition}
Bilinéaire, symétrique, positive ($\langle x,x\rangle\geq 0$) et définie ($\langle x,x\rangle=0\Rightarrow x=0$).

## Identités de polarisation {#polarisation}
$\langle x,y\rangle=\frac12\left(\|x+y\|^2-\|x\|^2-\|y\|^2\right)=\frac14\left(\|x+y\|^2-\|x-y\|^2\right)$.

## Identité du parallélogramme {#parallelogramme}
$\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2$. Une norme qui ne la vérifie pas ne provient d'aucun produit scalaire.

## Pourquoi $\int_a^bfg$ est-il défini sur $C([a,b],\mathbb{R})$ ? {#integrale}
Si $\int_a^bf^2=0$ avec $f^2$ continue et positive, alors $f^2=0$ : c'est la continuité qui sert. Sur les fonctions continues par morceaux, ce n'est plus défini.

## Produit scalaire usuel sur $\mathcal{M}_n(\mathbb{R})$ {#matrices}
$\langle A,B\rangle=\mathrm{tr}({}^tAB)=\sum_{i,j}a_{ij}b_{ij}$.

## Écriture matricielle dans une base quelconque {#gram}
$\langle x,y\rangle={}^tXSY$, où $S=(\langle e_i,e_j\rangle)$ est symétrique à valeurs propres strictement positives.
