---
id: relations-equivalence-demo-1
type: demonstration
titre: "Deux classes sont égales ou disjointes"
notions: [relations-equivalence]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\mathcal{R}$ une relation d'équivalence sur $E$. Démontre que, pour tous $x, y \in E$, les classes $\bar{x}$ et $\bar{y}$ sont égales ou disjointes. En déduis qu'elles forment une partition de $E$.

## Indices
1. Suppose $\bar{x} \cap \bar{y} \neq \varnothing$ et prends $z$ dans l'intersection.
2. Montre d'abord que $x \,\mathcal{R}\, y$.
3. Pour l'égalité, procède par double inclusion.

## Étape clé
D'un élément commun $z$, déduire $x \,\mathcal{R}\, y$ par symétrie puis transitivité, puis en déduire $\bar{y} \subset \bar{x}$.

## Corrigé
Supposons $\bar{x} \cap \bar{y} \neq \varnothing$ et soit $z$ dans l'intersection : $x \,\mathcal{R}\, z$ et $y \,\mathcal{R}\, z$. Par symétrie, $z \,\mathcal{R}\, y$, puis par transitivité $x \,\mathcal{R}\, y$.

**$\bar{y} \subset \bar{x}$.** Soit $t \in \bar{y}$ : $y \,\mathcal{R}\, t$. Avec $x \,\mathcal{R}\, y$, la transitivité donne $x \,\mathcal{R}\, t$, donc $t \in \bar{x}$.

**$\bar{x} \subset \bar{y}$.** Par symétrie, $y \,\mathcal{R}\, x$, et le même argument, en échangeant les rôles, donne $\bar{x} \subset \bar{y}$.

Donc $\bar{x} = \bar{y}$. Deux classes sont donc égales ou disjointes.

**Partition.** Par réflexivité, $x \in \bar{x}$ : chaque classe est non vide et la réunion des classes contient tout élément de $E$, donc vaut $E$. Avec ce qui précède, les classes distinctes sont deux à deux disjointes : elles forment une partition de $E$.

## Erreurs fréquentes
- Oublier la réflexivité, qui sert à montrer que les classes sont non vides et recouvrent $E$.
- Ne montrer qu'une inclusion.
