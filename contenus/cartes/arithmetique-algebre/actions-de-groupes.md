---
notions: [actions-de-groupes]
origine: lemme
relecture: a-relire
---

## Définis une action d'un groupe $G$ sur un ensemble $E$ {#definition}
Une application $(g, x) \mapsto g \cdot x$ de $G \times E$ dans $E$ telle que $e \cdot x = x$ et $g \cdot (h \cdot x) = (gh) \cdot x$.

## Orbite et stabilisateur de $x \in E$ {#orbite-stabilisateur}
Orbite : $G \cdot x = \{g \cdot x,\ g \in G\}$, partie de $E$. Stabilisateur : $G_x = \{g \in G,\ g \cdot x = x\}$, sous-groupe de $G$.

## Énonce la relation orbite-stabilisateur {#relation}
Si $G$ est fini, $|G \cdot x| \times |G_x| = |G|$ ; le cardinal d'une orbite divise $|G|$.

## Que forment les orbites ? {#partition}
Une partition de $E$. D'où la formule des classes : $|E| = \sum |G \cdot x_i|$, sur un représentant par orbite.

## Rotations du cube agissant sur les faces {#cube}
$24$ rotations, une seule orbite de $6$ faces, stabilisateur d'une face : les $4$ rotations d'axe passant par son centre. $6 \times 4 = 24$.

## La conjugaison est-elle une action de $G$ sur lui-même ? {#conjugaison}
Oui : $g \cdot x = gxg^{-1}$ vérifie $e \cdot x = x$ et $g \cdot (h \cdot x) = ghxh^{-1}g^{-1} = (gh) \cdot x$.
