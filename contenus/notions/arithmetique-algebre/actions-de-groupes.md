---
id: actions-de-groupes
titre: "Groupes agissant sur un ensemble"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupe-symetrique]]"]
ouvre_sur: ["[[groupes-isometries-figures]]"]
voir_aussi: ["[[ordre-element-lagrange]]", "[[isometries-plan]]", "[[frises-pavages]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $G$ un groupe de neutre $e$ et $E$ un ensemble. Une **action** de $G$ sur $E$ est une application $G \times E \to E$, $(g, x) \mapsto g \cdot x$, telle que, pour tous $g, h \in G$ et $x \in E$ :
$$
e \cdot x = x \qquad \text{et} \qquad g \cdot (h \cdot x) = (gh) \cdot x.
$$
De façon équivalente, c'est un morphisme de groupes de $G$ dans le groupe des bijections de $E$.

Pour $x \in E$ :

- l'**orbite** de $x$ est $G \cdot x = \{g \cdot x,\ g \in G\}$ ;
- le **stabilisateur** de $x$ est $G_x = \{g \in G,\ g \cdot x = x\}$, sous-groupe de $G$.

## Énoncé

1. Les orbites forment une **partition** de $E$ (elles sont les classes de la relation « $y = g \cdot x$ pour un $g \in G$ »).
2. **Relation orbite-stabilisateur.** Si $G$ est fini, $|G \cdot x| \times |G_x| = |G|$ ; en particulier le cardinal d'une orbite divise $|G|$.
3. **Formule des classes.** Si $E$ est fini et $x_1, \dots, x_r$ représentent les orbites, $|E| = \sum_{i=1}^{r} |G \cdot x_i|$.

## Exemples et contre-exemples

- $S_n$ agit sur $\llbracket 1, n \rrbracket$ par $\sigma \cdot k = \sigma(k)$ ; une seule orbite, et le stabilisateur de $n$ s'identifie à $S_{n-1}$ : on retrouve $|S_n| = n \times (n-1)!$.
- Le groupe des isométries du plan qui laissent invariant un carré (groupe diédral, $8$ éléments) agit sur les $4$ sommets : une orbite de cardinal $4$, stabilisateur d'un sommet de cardinal $2$ (identité et symétrie par rapport à la diagonale passant par ce sommet). On a bien $4 \times 2 = 8$.
- Le groupe des rotations d'un cube (24 éléments) agit sur les 6 faces : orbite de cardinal 6, stabilisateur d'une face formé des 4 rotations d'axe passant par son centre.
- $(g, x) \mapsto g^{-1}x$ n'est pas une action à gauche de $G$ sur lui-même quand $G$ n'est pas commutatif ; $(g, x) \mapsto gxg^{-1}$ (conjugaison) en est une.

## Erreurs classiques

- Oublier l'axiome $e \cdot x = x$, ou vérifier $g \cdot (h \cdot x) = (hg) \cdot x$ au lieu de $(gh) \cdot x$.
- Confondre l'orbite (une partie de $E$) et le stabilisateur (une partie de $G$).
- Appliquer orbite-stabilisateur avec un groupe infini.

## À l'oral

Bac+3 et bac+5 : le programme demande des « exemples de groupes agissant sur un ensemble » et de groupes laissant invariante une partie du plan ou de l'espace. Les groupes de symétries d'un polygone régulier ou d'un solide servent dans les leçons 14 (transformations, frises et pavages) et 16 (solides) ; voir [[groupes-isometries-figures]]. Le dénombrement de coloriages à symétrie près en est une application classique.
