---
id: applications-affines
titre: "Applications affines usuelles"
domaine: geometrie
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[barycentres]]", "[[applications-lineaires]]"]
ouvre_sur: []
voir_aussi: ["[[transformations-du-plan]]", "[[homotheties-projections-symetries]]", "[[isometries-affines-plan]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $\mathcal{E}$ et $\mathcal{F}$ deux espaces affines réels de directions $E$ et $F$. Une application $f:\mathcal{E}\to\mathcal{F}$ est **affine** s'il existe une application linéaire $\vec f:E\to F$ telle que

$$
\forall M,N\in\mathcal{E},\quad \overrightarrow{f(M)f(N)}=\vec f\big(\overrightarrow{MN}\big).
$$

$\vec f$ est alors unique : c'est la **partie linéaire** de $f$. Pour tout point $O$, $f(M)=f(O)+\vec f(\overrightarrow{OM})$ ; une application affine est donc déterminée par l'image d'un point et sa partie linéaire.

## Énoncé

1. **Caractérisation.** $f$ est affine si et seulement si elle conserve les [[barycentres]] : l'image du barycentre de $(A_i,\lambda_i)$, avec $\sum\lambda_i\neq 0$, est le barycentre de $(f(A_i),\lambda_i)$. En particulier, $f$ conserve les milieux, l'alignement, le parallélisme et les rapports de vecteurs colinéaires.
2. **Bijectivité.** $f$ est bijective si et seulement si $\vec f$ l'est ; les bijections affines de $\mathcal{E}$ forment un groupe, et $f\mapsto\vec f$ est un morphisme de groupes vers $GL(E)$.
3. **Point fixe.** Si $\mathcal{E}$ est de dimension finie et si $1$ n'est pas valeur propre de $\vec f$, alors $f$ admet un unique point fixe $\Omega$, et $f(M)=\Omega+\vec f(\overrightarrow{\Omega M})$.

**Applications usuelles.**

- Translation de vecteur $\vec u$ : $\vec f=\mathrm{id}_E$.
- Homothétie de centre $\Omega$ et de rapport $k\in\mathbb{R}\setminus\{0,1\}$ : $f(M)=\Omega+k\,\overrightarrow{\Omega M}$, $\vec f=k\,\mathrm{id}_E$. Les bijections affines dont la partie linéaire est une homothétie vectorielle $k\,\mathrm{id}_E$ ($k\neq0$) sont exactement les translations ($k=1$) et les homothéties ($k\neq 1$).
- Projection sur un sous-espace affine $\mathcal{G}$ parallèlement à $H$, où $E=\vec{\mathcal{G}}\oplus H$ ; une application affine $p$ vérifie $p\circ p=p$ si et seulement si c'est une projection (sur l'ensemble de ses points fixes, parallèlement à $\ker\vec p$).
- Symétrie par rapport à $\mathcal{G}$ parallèlement à $H$ ; une application affine $s$ vérifie $s\circ s=\mathrm{id}$ si et seulement si c'est une symétrie : le milieu de $M$ et $s(M)$ est toujours un point fixe.

Partie linéaire : voir [[homotheties-projections-symetries]] et [[applications-lineaires]].

## Exemples et contre-exemples

- $f(x,y)=(2x+1,\,2y-3)$ : $\vec f=2\,\mathrm{id}$, point fixe $(-1,3)$ ; $f$ est l'homothétie de centre $(-1,3)$ et de rapport $2$.
- $g(x,y)=(x^2,y)$ n'est pas affine : le milieu de $(0,0)$ et $(2,0)$ est $(1,0)$, d'image $(1,0)$, alors que le milieu des images $(0,0)$ et $(4,0)$ est $(2,0)$.
- Une translation de vecteur non nul n'a aucun point fixe : ici $1$ est valeur propre de $\vec f=\mathrm{id}$.

## Erreurs classiques

- Confondre « affine » et « linéaire » : une application affine de $\mathbb{R}^n$ dans lui-même est linéaire si et seulement si elle fixe l'origine.
- Oublier qu'une homothétie de rapport $-1$ est une symétrie centrale, et qu'on exclut en général le rapport $0$.
- Chercher le centre d'une homothétie-translation sans vérifier que $k\neq1$.

## À l'oral

Notion mise en jeu à l'oral bac+3 dès qu'un exercice utilise une transformation ; elle fonde la leçon 14 (transformations) côté bac+5.
