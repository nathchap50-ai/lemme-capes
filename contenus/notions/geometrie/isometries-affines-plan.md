---
id: isometries-affines-plan
titre: "Isométries affines du plan"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[isometries-plan]]", "[[transformations-du-plan]]"]
ouvre_sur: ["[[similitudes]]", "[[groupes-isometries-figures]]"]
voir_aussi: ["[[applications-affines]]", "[[complexes-geometrie]]", "[[frises-pavages]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathcal{P}$ un plan affine euclidien orienté, de direction $E$. Une **isométrie** de $\mathcal{P}$ est une application $f:\mathcal{P}\to\mathcal{P}$ qui conserve les distances : $f(M)f(N)=MN$ pour tous $M,N$. Toute isométrie est affine, bijective, et sa partie linéaire $\vec f$ appartient à $O(E)$ (voir [[applications-affines]]). On appelle **déplacement** une isométrie telle que $\vec f\in SO(E)$, **antidéplacement** sinon.

## Énoncé

**1. Classification.** Toute isométrie du plan est d'un et d'un seul des types suivants.

| $\vec f$ | Points fixes de $f$ | $f$ |
|---|---|---|
| $\mathrm{id}_E$ | tout le plan | identité |
| $\mathrm{id}_E$ | aucun | translation de vecteur $\vec u\neq\vec0$ |
| rotation d'angle $\theta\not\equiv0$ | un seul point $\Omega$ | rotation de centre $\Omega$ et d'angle $\theta$ |
| réflexion d'axe $\vec{\mathcal{D}}$ | une droite $\mathcal{D}$ | réflexion d'axe $\mathcal{D}$ |
| réflexion d'axe $\vec{\mathcal{D}}$ | aucun | symétrie glissée |

Une **symétrie glissée** s'écrit de façon unique $f=t_{\vec u}\circ s_{\mathcal{D}}$ avec $\vec u\neq\vec0$ **dirigeant** $\mathcal{D}$ ; alors $t_{\vec u}\circ s_{\mathcal{D}}=s_{\mathcal{D}}\circ t_{\vec u}$, $f\circ f=t_{2\vec u}$, et $\mathcal{D}$ est l'ensemble des milieux des segments $[Mf(M)]$.

**2. Composées de deux réflexions.** Si $\mathcal{D}\parallel\mathcal{D}'$, $s_{\mathcal{D}'}\circ s_{\mathcal{D}}$ est la translation de vecteur $2\vec{v}$, où $\vec v$ est le vecteur orthogonal à $\mathcal{D}$ qui envoie $\mathcal{D}$ sur $\mathcal{D}'$. Si $\mathcal{D}$ et $\mathcal{D}'$ sont sécantes en $O$, c'est la rotation de centre $O$ et d'angle $2(\mathcal{D},\mathcal{D}')$. Toute isométrie du plan est composée d'au plus trois réflexions (au plus deux pour un déplacement).

**3. Écriture complexe** (repère orthonormé direct) : les déplacements sont les $z\mapsto az+b$, les antidéplacements les $z\mapsto a\bar z+b$, avec $|a|=1$ et $b\in\mathbb{C}$.

**4. Groupes.** Les isométries forment un groupe $\mathrm{Is}(\mathcal{P})$ ; les déplacements en forment un sous-groupe distingué d'indice $2$ ; les translations forment un sous-groupe distingué, noyau du morphisme $f\mapsto\vec f$.

## Exemples et contre-exemples

- $z\mapsto\bar z+1$ : réflexion d'axe $(Ox)$ suivie de la translation de vecteur $1$, qui dirige l'axe : symétrie glissée sans point fixe.
- $z\mapsto\bar z+i$ : $x+iy\mapsto x+i(1-y)$ est la réflexion d'axe la droite $y=\frac12$, et non une symétrie glissée, car le vecteur $i$ est orthogonal à $(Ox)$.
- $z\mapsto iz+1$ : rotation d'angle $\frac\pi2$ et de centre $\omega$ vérifiant $\omega=i\omega+1$, soit $\omega=\frac{1}{1-i}=\frac{1+i}{2}$.

## Erreurs classiques

- Écrire une symétrie glissée comme « réflexion suivie d'une translation quelconque » : il faut un vecteur dirigeant l'axe, sinon on obtient une simple réflexion d'un autre axe.
- Oublier les symétries glissées dans la liste des antidéplacements (elles apparaissent pourtant dans les frises et les pavages).
- Confondre $\vec f$ et $f$ : une translation a pour partie linéaire l'identité mais n'a pas de point fixe.

## À l'oral

Programme spécifique bac+5 (isométries affines du plan euclidien) ; à rattacher à la leçon 14 (transformations, frises et pavages).
