---
id: determinant-endomorphisme
titre: "Déterminant d'une famille de vecteurs et d'un endomorphisme"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[determinant]]", "[[changement-de-base]]"]
ouvre_sur: ["[[orientation-produit-vectoriel]]"]
voir_aussi: ["[[perimetres-aires-volumes]]", "[[matrices-equivalentes-semblables]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n\geq 1$ et $\mathcal{B}$ une base de $E$.
- Le **déterminant dans la base $\mathcal{B}$** d'une famille $(x_1,\dots,x_n)$ de $n$ vecteurs de $E$ est le déterminant de la matrice dont la $j$-ième colonne contient les coordonnées de $x_j$ dans $\mathcal{B}$. On le note $\det_{\mathcal{B}}(x_1,\dots,x_n)$.
- Le **déterminant d'un endomorphisme** $f$ de $E$ est $\det f=\det\operatorname{Mat}_{\mathcal{B}}(f)$.

## Énoncé

- $\det_{\mathcal{B}}$ est l'unique forme $n$-linéaire alternée sur $E$ qui vaut $1$ en $\mathcal{B}$. Si $\mathcal{B}'$ est une autre base, $\det_{\mathcal{B}'}=\det_{\mathcal{B}'}(\mathcal{B})\,\det_{\mathcal{B}}$.
- $(x_1,\dots,x_n)$ est une base de $E$ si et seulement si $\det_{\mathcal{B}}(x_1,\dots,x_n)\neq 0$ ; cette condition ne dépend pas de la base $\mathcal{B}$ choisie.
- $\det f$ ne dépend pas de la base : deux matrices semblables ont même déterminant ($\det(P^{-1}AP)=\det A$).
- $\det(g\circ f)=\det g\,\det f$, $\det(\mathrm{id}_E)=1$, et $f\in GL(E)\iff\det f\neq 0$.
- $\det_{\mathcal{B}}\big(f(x_1),\dots,f(x_n)\big)=\det f\cdot\det_{\mathcal{B}}(x_1,\dots,x_n)$.

## Exemples et contre-exemples

- Dans $\mathbb{R}^2$ muni de sa base canonique, $|\det(u,v)|$ est l'aire du parallélogramme construit sur $u$ et $v$, et le signe indique l'[[orientation-produit-vectoriel|orientation]] de $(u,v)$.
- Homothétie : $\det(\lambda\,\mathrm{id}_E)=\lambda^n$. Symétrie par rapport à $F$ parallèlement à $G$ : $\det s=(-1)^{\dim G}$. Rotation du plan : $\det=1$.
- $\det_{\mathcal{B}}(x_1,\dots,x_n)$ dépend de $\mathcal{B}$ : dans $\mathbb{R}^2$, $\det_{\mathcal{B}}(e_1,e_2)=1$ pour la base canonique $\mathcal{B}=(e_1,e_2)$ mais vaut $\frac{1}{2}$ dans la base $(2e_1,e_2)$.

## Erreurs classiques

- Parler du déterminant d'une famille sans préciser la base (seule sa nullité est intrinsèque).
- Parler du déterminant d'une application linéaire entre deux espaces différents.
- Écrire $\det(\lambda\,\mathrm{id}_E)=\lambda$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, l'interprétation comme aire orientée éclaire la colinéarité (leçon 22) et les aires (leçon 17) au niveau du professeur.
