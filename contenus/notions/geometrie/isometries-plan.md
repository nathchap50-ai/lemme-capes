---
id: isometries-plan
titre: "Isométries vectorielles du plan"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[isometries-vectorielles]]", "[[complexes-argument]]"]
ouvre_sur: ["[[isometries-espace]]", "[[isometries-affines-plan]]"]
voir_aussi: ["[[complexes-geometrie]]", "[[fonctions-trigonometriques]]", "[[groupe-racines-unite]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $E$ un plan euclidien orienté et, pour $\theta\in\mathbb{R}$,

$$
R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad S_\theta=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}.
$$

1. **Matrices orthogonales d'ordre 2.** $SO_2(\mathbb{R})=\{R_\theta \mid \theta\in\mathbb{R}\}$ et $O_2(\mathbb{R})\setminus SO_2(\mathbb{R})=\{S_\theta \mid \theta\in\mathbb{R}\}$. On a $R_\theta R_\varphi=R_{\theta+\varphi}$, et $\theta\mapsto R_\theta$ induit un isomorphisme de $\mathbb{R}/2\pi\mathbb{Z}$ sur $SO_2(\mathbb{R})$ ; en particulier $SO_2(\mathbb{R})$ est commutatif, isomorphe au groupe $\mathbb{U}$ des complexes de module $1$.
2. **Rotations.** Si $f\in SO(E)$, sa matrice est la même $R_\theta$ dans **toutes** les bases orthonormées directes : $f$ est la rotation d'angle $\theta$ (défini modulo $2\pi$). Dans une base orthonormée indirecte, sa matrice est $R_{-\theta}$. On a $\mathrm{tr} f=2\cos\theta$. En identifiant $E$ à $\mathbb{C}$ par une base orthonormée directe, la rotation d'angle $\theta$ s'écrit $z\mapsto e^{i\theta}z$.
3. **Réflexions.** Si $f\in O(E)\setminus SO(E)$, sa matrice dans une base orthonormée $(e_1,e_2)$ est de la forme $S_\theta$ et $f$ est la **réflexion** (symétrie orthogonale) d'axe la droite dirigée par $\cos\frac\theta2\,e_1+\sin\frac\theta2\,e_2$. En complexes : $z\mapsto e^{i\theta}\bar z$. Une isométrie vectorielle du plan est donc soit une rotation, soit une réflexion.
4. **Compositions.** $S_\theta S_\varphi=R_{\theta-\varphi}$ : la composée $s_{\mathcal{D}'}\circ s_{\mathcal{D}}$ de deux réflexions d'axes $\mathcal{D}$ et $\mathcal{D}'$ est la rotation d'angle $2(\mathcal{D},\mathcal{D}')$. Toute rotation est composée de deux réflexions, la première pouvant être choisie arbitrairement. $O(E)$ n'est pas commutatif : $R_\theta S_0R_\theta^{-1}=S_{2\theta}$.

## Exemples et contre-exemples

- $\begin{pmatrix}0&1\\1&0\end{pmatrix}=S_{\pi/2}$ : réflexion d'axe dirigé par $\left(\cos\frac\pi4,\sin\frac\pi4\right)$, c'est-à-dire la droite $y=x$.
- $\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}=R_\theta$ avec $\cos\theta=\frac35$ et $\sin\theta=\frac45$.
- $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ et $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ sont deux rotations, d'angles $\frac\pi2$ et $-\frac\pi2$ : le même endomorphisme a l'une ou l'autre matrice selon l'orientation de la base orthonormée choisie.

## Erreurs classiques

- Lire l'angle de l'axe d'une réflexion $S_\theta$ comme $\theta$ au lieu de $\frac\theta2$.
- Parler de l'angle d'une rotation sans avoir orienté le plan, ou sans préciser que la base est directe.
- Penser que la composée de deux réflexions est une réflexion, ou que la composée dépend seulement des axes et non de leur ordre (elle est remplacée par sa réciproque si on échange l'ordre).

## À l'oral

Programme spécifique bac+5 (isométries vectorielles en dimension $2$) ; lien naturel avec la leçon 10 (complexes et géométrie) et la leçon 11 (trigonométrie).
