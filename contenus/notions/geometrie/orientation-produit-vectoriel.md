---
id: orientation-produit-vectoriel
titre: "Orientation, produit mixte et produit vectoriel"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[bases-orthonormees]]", "[[determinant-endomorphisme]]"]
ouvre_sur: ["[[isometries-espace]]"]
voir_aussi: ["[[determinant]]", "[[representations-parametriques-espace]]", "[[produit-scalaire-espace]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un espace vectoriel réel de dimension $n\geq1$.

- Deux bases $\mathcal{B}$ et $\mathcal{B}'$ ont **même orientation** si le déterminant de la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ est strictement positif. C'est une relation d'équivalence à deux classes ; **orienter** $E$, c'est choisir l'une d'elles, dont les bases sont dites **directes**.
- Si $E$ est euclidien orienté, le **produit mixte** de $x_1,\dots,x_n$ est $[x_1,\dots,x_n]=\det_{\mathcal{B}}(x_1,\dots,x_n)$, où $\mathcal{B}$ est une base orthonormée directe quelconque : il ne dépend pas de $\mathcal{B}$, car la matrice de passage entre deux telles bases est dans $SO_n(\mathbb{R})$.
- Si $n=3$, le **produit vectoriel** de $x$ et $y$ est l'unique vecteur $x\wedge y$ tel que $\langle x\wedge y,z\rangle=[x,y,z]$ pour tout $z\in E$. Son existence et son unicité viennent de la représentation des formes linéaires par le produit scalaire.

## Énoncé

En dimension $3$, $E$ euclidien orienté :

1. $(x,y)\mapsto x\wedge y$ est bilinéaire et antisymétrique ; $x\wedge y=0$ si et seulement si $x$ et $y$ sont colinéaires.
2. $x\wedge y$ est orthogonal à $x$ et à $y$ ; si $(x,y)$ est libre, $(x,y,x\wedge y)$ est une base directe.
3. **Identité de Lagrange** : $\|x\wedge y\|^2+\langle x,y\rangle^2=\|x\|^2\|y\|^2$ ; pour $x,y$ non nuls d'angle $\theta\in[0,\pi]$, $\|x\wedge y\|=\|x\|\,\|y\|\sin\theta$, aire du parallélogramme construit sur $x$ et $y$. De même $|[x,y,z]|$ est le volume du parallélépipède construit sur $x$, $y$, $z$.
4. **Coordonnées** dans une base orthonormée directe : $x\wedge y=(x_2y_3-x_3y_2,\ x_3y_1-x_1y_3,\ x_1y_2-x_2y_1)$.
5. **Double produit vectoriel** : $x\wedge(y\wedge z)=\langle x,z\rangle y-\langle x,y\rangle z$.

Usage en géométrie : un vecteur normal au plan dirigé par $\vec u$ et $\vec v$ non colinéaires est $\vec u\wedge\vec v$.

## Exemples et contre-exemples

- Dans une base orthonormée directe $(e_1,e_2,e_3)$ : $e_1\wedge e_2=e_3$, $e_2\wedge e_3=e_1$, $e_3\wedge e_1=e_2$.
- $(1,2,0)\wedge(0,1,3)=(6,-3,1)$ ; on vérifie $\langle(6,-3,1),(1,2,0)\rangle=0$ et $\langle(6,-3,1),(0,1,3)\rangle=0$.
- Le produit vectoriel n'est pas associatif : $(e_1\wedge e_1)\wedge e_2=0$, alors que $e_1\wedge(e_1\wedge e_2)=e_1\wedge e_3=-e_2$.

## Erreurs classiques

- Confondre produit scalaire (un réel) et produit vectoriel (un vecteur) ; le jury le signale dans ses rapports.
- Calculer le produit vectoriel en coordonnées dans une base non orthonormée ou indirecte.
- Écrire $x\wedge y=y\wedge x$, ou simplifier $x\wedge y=x\wedge z$ en $y=z$ (on obtient seulement $y-z$ colinéaire à $x$).

## À l'oral

Programme spécifique bac+5 (orientation) ; notion mise en jeu à l'oral bac+3 en géométrie de l'espace (vecteur normal, aires, volumes).
