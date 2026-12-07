---
id: matrice-application-lineaire
titre: "Matrice d'une application linéaire"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[applications-lineaires]]", "[[bases-dimension]]", "[[calcul-matriciel]]"]
ouvre_sur: ["[[changement-de-base]]", "[[rang-matrice]]"]
voir_aussi: ["[[isometries-vectorielles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ de dimension $p$, muni d'une base $\mathcal{B}=(e_1,\dots,e_p)$, et $F$ de dimension $n$, muni d'une base $\mathcal{C}=(f_1,\dots,f_n)$. La **matrice de $f\in\mathcal{L}(E,F)$ dans les bases $\mathcal{B}$ et $\mathcal{C}$** est la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)\in\mathcal{M}_{n,p}(\mathbb{K})$ dont la $j$-ième **colonne** contient les coordonnées de $f(e_j)$ dans $\mathcal{C}$. Pour un endomorphisme, on prend en général la même base au départ et à l'arrivée et l'on note $\operatorname{Mat}_{\mathcal{B}}(f)\in\mathcal{M}_p(\mathbb{K})$.

## Énoncé

- Si $X$ est la colonne des coordonnées de $x$ dans $\mathcal{B}$ et $Y$ celle de $f(x)$ dans $\mathcal{C}$, alors $Y=AX$ où $A=\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)$.
- $f\mapsto\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)$ est un isomorphisme de $\mathcal{L}(E,F)$ sur $\mathcal{M}_{n,p}(\mathbb{K})$.
- **Composition** : si $g\in\mathcal{L}(F,G)$ et $\mathcal{D}$ est une base de $G$, $\operatorname{Mat}_{\mathcal{B},\mathcal{D}}(g\circ f)=\operatorname{Mat}_{\mathcal{C},\mathcal{D}}(g)\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)$. C'est la raison d'être de la définition du produit matriciel.
- Si $\dim E=\dim F$, $f$ est un isomorphisme si et seulement si sa matrice est inversible, et alors $\operatorname{Mat}_{\mathcal{C},\mathcal{B}}(f^{-1})=\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)^{-1}$.

## Exemples et contre-exemples

Dérivation $D$ sur l'espace $\mathcal{P}_2$ des fonctions polynomiales de degré au plus $2$, dans la base $(1,x,x^2)$ (fonctions de la variable $x$) : $D(1)=0$, $D(x)=1$, $D(x^2)=2x$, d'où
$$
\operatorname{Mat}(D)=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}.
$$

Rotation vectorielle d'angle $\theta$ de $\mathbb{R}^2$ dans la base canonique : $\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$.

## Erreurs classiques

- Ranger les coordonnées de $f(e_j)$ en **ligne** au lieu de colonne (on obtient la transposée).
- Parler de « la matrice de $f$ » sans préciser les bases.
- Inverser l'ordre dans la composition : la matrice de $g\circ f$ est $BA$, pas $AB$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, la matrice d'une rotation ou d'une symétrie intervient dans les leçons 14 (transformations) et 10 (complexes en géométrie).
