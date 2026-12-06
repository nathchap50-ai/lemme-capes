---
id: groupes-isometries-figures
titre: "Groupes d'isométries laissant une figure invariante"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[isometries-affines-plan]]", "[[actions-de-groupes]]"]
ouvre_sur: []
voir_aussi: ["[[frises-pavages]]", "[[isometries-espace]]", "[[groupe-symetrique]]", "[[ordre-element-lagrange]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathcal{E}$ un espace affine euclidien (plan ou espace) et $\mathcal{F}$ une partie de $\mathcal{E}$. L'ensemble

$$
\mathrm{Is}(\mathcal{F})=\{f \text{ isométrie de } \mathcal{E} \mid f(\mathcal{F})=\mathcal{F}\}
$$

est un sous-groupe du groupe des isométries de $\mathcal{E}$ : c'est le **groupe des isométries laissant $\mathcal{F}$ invariante**. Ses éléments déplacements (isométries directes) forment un sous-groupe $\mathrm{Is}^+(\mathcal{F})$, d'indice $1$ ou $2$.

## Énoncé

1. **Point fixe commun.** Si $\mathcal{F}=\{A_1,\dots,A_n\}$ est finie, toute isométrie qui conserve $\mathcal{F}$ fixe son isobarycentre $G$ (une application affine conserve les barycentres). Dans le plan, $\mathrm{Is}(\mathcal{F})$ ne contient alors que des rotations de centre $G$ et des réflexions d'axe passant par $G$.
2. **Polygone régulier à $n$ côtés** ($n\geq3$), de centre $O$ : $\mathrm{Is}(\mathcal{F})$ est le **groupe diédral** $D_n$, d'ordre $2n$, formé des $n$ rotations de centre $O$ et d'angles $\frac{2k\pi}{n}$ ($k\in\llbracket 0,n-1\rrbracket$) et de $n$ réflexions. Plus généralement, un sous-groupe fini d'ordre $m$ du groupe orthogonal du plan est soit le groupe cyclique des $m$ rotations d'angles $\frac{2k\pi}{m}$, soit (si $m=2n$ est pair) un groupe diédral formé des $n$ rotations d'angles $\frac{2k\pi}{n}$ et de $n$ réflexions.
3. **Action sur les sommets.** $\mathrm{Is}(\mathcal{F})$ agit sur l'ensemble des sommets ; la relation $|G|=|\text{orbite}|\times|\text{stabilisateur}|$ (voir [[actions-de-groupes]]) permet de calculer des ordres.
4. **Solides de l'espace.**
   - Tétraèdre régulier : $\mathrm{Is}(\mathcal{F})\simeq\mathfrak{S}_4$ (ordre $24$, action fidèle sur les $4$ sommets) et $\mathrm{Is}^+(\mathcal{F})\simeq\mathfrak{A}_4$ (ordre $12$).
   - Cube : $\mathrm{Is}^+(\mathcal{F})\simeq\mathfrak{S}_4$ (ordre $24$, action sur les $4$ grandes diagonales) et $\mathrm{Is}(\mathcal{F})$ est d'ordre $48$ (il contient la symétrie centrale $-\mathrm{id}$).

## Exemples et contre-exemples

- Rectangle non carré : $4$ isométries (identité, symétrie centrale, deux réflexions d'axes les médiatrices des côtés) ; le groupe est isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$, non cyclique. Les diagonales ne sont pas des axes de symétrie.
- Triangle équilatéral : $D_3$, d'ordre $6$, isomorphe à $\mathfrak{S}_3$ car toute permutation des sommets est réalisée par une isométrie.
- Ordre de $\mathrm{Is}^+$ du cube par orbite-stabilisateur : $6$ faces, et $4$ rotations conservant une face donnée, d'où $6\times4=24$.

## Erreurs classiques

- Compter les rotations d'un polygone régulier sans l'identité, ou oublier les réflexions.
- Prendre les diagonales d'un rectangle (ou d'un parallélogramme) pour des axes de symétrie.
- Affirmer que $\mathrm{Is}^+$ du cube est isomorphe à $\mathfrak{S}_4$ via l'action sur les sommets (il y en a $8$) ou sur les faces : c'est l'action sur les grandes diagonales qui est fidèle et bijective.

## À l'oral

Leçon 14 (transformations, frises et pavages) côté bac+5 ; à l'oral bac+3, notion mise en jeu avec les groupes et actions de groupes.
