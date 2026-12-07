---
id: formule-grassmann-demo-1
type: demonstration
titre: "Grassmann par le théorème du rang"
notions: [theoreme-du-rang, formule-grassmann]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $F$ et $G$ deux sous-espaces de dimension finie d'un $\mathbb{K}$-espace vectoriel $E$. On considère $\varphi:F\times G\to E$, $(x,y)\mapsto x+y$.
1. Montre que $\varphi$ est linéaire et détermine son image.
2. Montre que son noyau est $\{(z,-z),\ z\in F\cap G\}$ et qu'il est isomorphe à $F\cap G$.
3. En déduire la formule de Grassmann.

## Indices
1. $F\times G$ est un espace vectoriel pour les lois composante par composante, de dimension $\dim F+\dim G$.
2. $(x,y)\in\operatorname{Ker}\varphi$ signifie $y=-x$ : où se trouve alors $x$ ?
3. L'application $z\mapsto(z,-z)$ réalise l'isomorphisme.

## Étape clé
Identifier le noyau : $x+y=0$ avec $x\in F$, $y\in G$ force $x=-y\in G$, donc $x\in F\cap G$.

## Corrigé
**1.** Pour $(x,y),(x',y')\in F\times G$ et $\lambda\in\mathbb{K}$, $\varphi\big(\lambda(x,y)+(x',y')\big)=\lambda x+x'+\lambda y+y'=\lambda\varphi(x,y)+\varphi(x',y')$. Son image est $\{x+y,\ x\in F,\ y\in G\}=F+G$.

**2.** Si $\varphi(x,y)=0$, alors $y=-x$ ; donc $x=-y\in G$ et $x\in F$ : $x\in F\cap G$ et $(x,y)=(x,-x)$. Réciproquement, pour $z\in F\cap G$, $(z,-z)\in F\times G$ et $\varphi(z,-z)=0$. Ainsi $\operatorname{Ker}\varphi=\{(z,-z),\ z\in F\cap G\}$.

L'application $\psi:F\cap G\to\operatorname{Ker}\varphi$, $z\mapsto(z,-z)$, est linéaire, surjective d'après ce qui précède, et injective (si $(z,-z)=(0,0)$ alors $z=0$) : c'est un isomorphisme, et $\dim\operatorname{Ker}\varphi=\dim(F\cap G)$.

**3.** $F\times G$ est de dimension finie $\dim F+\dim G$ (si $(f_i)$ et $(g_j)$ sont des bases de $F$ et $G$, les $(f_i,0)$ et $(0,g_j)$ forment une base de $F\times G$). Le théorème du rang donne
$$
\dim F+\dim G=\dim\operatorname{Ker}\varphi+\operatorname{rg}\varphi=\dim(F\cap G)+\dim(F+G),
$$
ce qui est la formule de Grassmann.

## Erreurs fréquentes
- Affirmer $\dim(F\times G)=\dim F\cdot\dim G$ : c'est une somme.
- Dire que le noyau « est » $F\cap G$ : c'est un sous-espace de $F\times G$, seulement isomorphe à $F\cap G$.
