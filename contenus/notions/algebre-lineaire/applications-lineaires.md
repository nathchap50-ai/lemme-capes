---
id: applications-lineaires
titre: "Applications linéaires"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[espaces-vectoriels]]"]
ouvre_sur: ["[[noyau-image]]", "[[homotheties-projections-symetries]]", "[[matrice-application-lineaire]]", "[[applications-affines]]"]
voir_aussi: ["[[proportionnalite]]", "[[applications-injections-surjections]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels. Une application $f:E\to F$ est **linéaire** si
$$
\forall x,y\in E,\ \forall\lambda\in\mathbb{K},\quad f(\lambda x+y)=\lambda f(x)+f(y).
$$
On note $\mathcal{L}(E,F)$ leur ensemble, $\mathcal{L}(E)$ si $F=E$ (**endomorphismes**). Une application linéaire bijective est un **isomorphisme** ; un endomorphisme bijectif est un **automorphisme** ; on note $GL(E)$ leur ensemble (c'est un groupe pour la composition, voir plus loin [[groupes-sous-groupes]]). Une **forme linéaire** est un élément de $\mathcal{L}(E,\mathbb{K})$.

## Énoncé

- Si $f$ est linéaire, $f(0_E)=0_F$ et $f\big(\sum\lambda_k x_k\big)=\sum\lambda_k f(x_k)$.
- $\mathcal{L}(E,F)$ est un espace vectoriel ; la composée de deux applications linéaires est linéaire ; la réciproque d'un isomorphisme est linéaire.
- **Détermination par une base.** Si $(e_1,\dots,e_n)$ est une base de $E$ et $y_1,\dots,y_n$ des vecteurs quelconques de $F$, il existe une **unique** $f\in\mathcal{L}(E,F)$ telle que $f(e_k)=y_k$ pour tout $k$.
- Deux espaces de dimension finie sont isomorphes si et seulement s'ils ont la même dimension ; si $\dim E=n$ et $\dim F=p$, $\dim\mathcal{L}(E,F)=np$.

## Exemples et contre-exemples

- La dérivation $f\mapsto f'$ de $\mathcal{C}^1(\mathbb{R},\mathbb{R})$ dans $\mathcal{C}^0(\mathbb{R},\mathbb{R})$, l'application $X\mapsto AX$ de $\mathcal{M}_{p,1}(\mathbb{K})$ dans $\mathcal{M}_{n,1}(\mathbb{K})$ pour $A\in\mathcal{M}_{n,p}(\mathbb{K})$, l'intégration $f\mapsto\int_a^b f$ sur les fonctions continues sur $[a,b]$ (forme linéaire).
- $x\mapsto x+1$ sur $\mathbb{R}$ n'est pas linéaire ($f(0)=1$) : c'est une fonction affine ([[applications-affines]]).
- $x\mapsto x^2$ sur $\mathbb{R}$ vérifie $f(0)=0$ sans être linéaire : $f(2)=4\neq 2f(1)$.
- La conjugaison $z\mapsto\bar z$ est $\mathbb{R}$-linéaire mais pas $\mathbb{C}$-linéaire : $\overline{i\cdot 1}=-i\neq i\cdot\bar 1$.

## Erreurs classiques

- Tenir $f(0)=0$ pour une condition suffisante de linéarité.
- Imposer des images arbitraires à une famille qui n'est pas une base : si la famille est liée, les images doivent respecter les mêmes relations.
- Oublier le corps (exemple de la conjugaison).
- Confondre, au collège, « fonction linéaire » $x\mapsto ax$ et « fonction affine » $x\mapsto ax+b$ : seule la première est linéaire au sens de l'algèbre.

## À l'oral

Au collège, les fonctions linéaires modélisent la proportionnalité (leçons 20 et 24). Notion mise en jeu à l'oral bac+3 : définition, exemples en dimension infinie, détermination par l'image d'une base.
