---
id: homotheties-projections-symetries
titre: "Homothéties, projections et symétries"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[somme-directe]]", "[[applications-lineaires]]"]
ouvre_sur: ["[[projections-orthogonales]]"]
voir_aussi: ["[[transformations-du-plan]]", "[[isometries-vectorielles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel.
- Pour $\lambda\in\mathbb{K}$, l'**homothétie** de rapport $\lambda$ est $\lambda\,\mathrm{id}_E:x\mapsto\lambda x$.
- Soient $F$ et $G$ deux sous-espaces supplémentaires, $E=F\oplus G$ ([[somme-directe]]). Tout $x\in E$ s'écrit de manière unique $x=x_F+x_G$ avec $x_F\in F$, $x_G\in G$. La **projection** sur $F$ parallèlement à $G$ est $p:x\mapsto x_F$ ; la **symétrie** par rapport à $F$ parallèlement à $G$ est $s:x\mapsto x_F-x_G$.

Ce sont des endomorphismes de $E$, et $s=2p-\mathrm{id}_E$.

## Énoncé

- **Projecteurs.** Un endomorphisme $p$ est une projection si et seulement si $p\circ p=p$. Dans ce cas, $E=\operatorname{Im} p\oplus\operatorname{Ker} p$, $\operatorname{Im} p=\operatorname{Ker}(p-\mathrm{id}_E)$, et $p$ est la projection sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$. L'application $\mathrm{id}_E-p$ est la projection sur $\operatorname{Ker} p$ parallèlement à $\operatorname{Im} p$.
- **Symétries.** Un endomorphisme $s$ est une symétrie si et seulement si $s\circ s=\mathrm{id}_E$. Dans ce cas, $s$ est la symétrie par rapport à $\operatorname{Ker}(s-\mathrm{id}_E)$ parallèlement à $\operatorname{Ker}(s+\mathrm{id}_E)$.
- En dimension finie, si $(e_1,\dots,e_n)$ est une base adaptée à $E=F\oplus G$ (une base de $F$ suivie d'une base de $G$), alors $p(e_i)=e_i$ et $s(e_i)=e_i$ pour $i\leq\dim F$, $p(e_i)=0$ et $s(e_i)=-e_i$ sinon. Avec les matrices d'endomorphismes (plus loin, [[matrice-application-lineaire]]), la matrice de $p$ est $\operatorname{diag}(1,\dots,1,0,\dots,0)$ et celle de $s$ est $\operatorname{diag}(1,\dots,1,-1,\dots,-1)$, avec $\dim F$ coefficients égaux à $1$.

## Exemples et contre-exemples

- Dans $\mathbb{R}^2$, projection sur $F=\operatorname{Vect}\big((1,0)\big)$ parallèlement à $G=\operatorname{Vect}\big((1,1)\big)$ : $(x,y)=(x-y)(1,0)+y(1,1)$, donc $p(x,y)=(x-y,0)$, et l'on vérifie $p\circ p=p$.
- Dans $\mathcal{M}_n(\mathbb{K})$, la transposition est la symétrie par rapport aux matrices symétriques parallèlement aux matrices antisymétriques.
- $f:(x,y)\mapsto(y,0)$ vérifie $f\circ f=0\neq f$ : ce n'est pas un projecteur, bien que $\operatorname{Im} f\subset\operatorname{Ker} f$.

## Erreurs classiques

- Confondre projection et projection **orthogonale** : la notion vectorielle ne fait intervenir aucun produit scalaire ([[projections-orthogonales]]).
- Déduire de $p\circ p=p$ que $p=0$ ou $p=\mathrm{id}_E$.
- Oublier la direction : « la projection sur $F$ » n'a de sens qu'avec un supplémentaire $G$ précisé.

## À l'oral

Au collège et au lycée, symétries et projections sont vues géométriquement (leçon 14 sur les transformations, leçon 22). Notion mise en jeu à l'oral bac+3.
