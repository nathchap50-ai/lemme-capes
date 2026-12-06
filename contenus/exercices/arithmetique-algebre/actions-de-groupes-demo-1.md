---
id: actions-de-groupes-demo-1
type: demonstration
titre: "Stabilisateurs et orbites"
notions: [actions-de-groupes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [orbite-stabilisateur-confondus]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit un groupe $G$ agissant sur un ensemble $E$.
1. Montre que pour tout $x \in E$, le stabilisateur $G_x$ est un sous-groupe de $G$.
2. On pose $x \sim y$ s'il existe $g \in G$ tel que $y = g \cdot x$. Montre que $\sim$ est une relation d'équivalence, dont les classes sont les orbites.

## Indices
1. Pour la stabilité par inverse : si $g \cdot x = x$, applique $g^{-1}$ aux deux membres.
2. La symétrie de $\sim$ utilise aussi $g^{-1}$ ; la transitivité utilise l'axiome $g \cdot (h \cdot x) = (gh) \cdot x$.

## Étape clé
$g^{-1} \cdot (g \cdot x) = (g^{-1}g) \cdot x = e \cdot x = x$ : chaque élément agit par une bijection.

## Corrigé
1. $e \cdot x = x$, donc $e \in G_x$. Si $g, h \in G_x$, $(gh) \cdot x = g \cdot (h \cdot x) = g \cdot x = x$, donc $gh \in G_x$. Si $g \in G_x$, alors $g^{-1} \cdot x = g^{-1} \cdot (g \cdot x) = (g^{-1}g) \cdot x = x$, donc $g^{-1} \in G_x$.

2. Réflexivité : $x = e \cdot x$. Symétrie : si $y = g \cdot x$, alors $g^{-1} \cdot y = x$. Transitivité : si $y = g \cdot x$ et $z = h \cdot y$, alors $z = h \cdot (g \cdot x) = (hg) \cdot x$. La classe de $x$ est $\{g \cdot x,\ g \in G\} = G \cdot x$.

Les orbites sont les classes d'une relation d'équivalence : elles forment une partition de $E$.
