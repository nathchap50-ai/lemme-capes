---
id: groupes-sous-groupes
titre: "Groupes et sous-groupes"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]"]
ouvre_sur: ["[[sous-groupes-de-z]]", "[[morphismes-groupes]]", "[[groupe-symetrique]]", "[[anneaux-corps]]"]
voir_aussi: ["[[ordre-element-lagrange]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **groupe** est un ensemble $G$ muni d'une loi de composition interne $(x, y) \mapsto x * y$ telle que :

- la loi est **associative** : $(x * y) * z = x * (y * z)$ pour tous $x, y, z \in G$ ;
- il existe un **élément neutre** $e \in G$ : $e * x = x * e = x$ pour tout $x \in G$ ;
- tout $x \in G$ a un **symétrique** $x' \in G$ : $x * x' = x' * x = e$.

Le neutre et le symétrique sont uniques. Le groupe est **abélien** (ou commutatif) si $x * y = y * x$ pour tous $x, y$. En notation multiplicative, le symétrique de $x$ est noté $x^{-1}$ ; en notation additive, $-x$.

Une partie $H$ de $G$ est un **sous-groupe** de $G$ si elle contient $e$, est stable par la loi et par passage au symétrique. Un sous-groupe est un groupe pour la loi induite.

## Énoncé (caractérisation pratique)

Soit $(G, *)$ un groupe et $H \subset G$. Alors $H$ est un sous-groupe de $G$ si et seulement si $H \neq \emptyset$ et, pour tous $x, y \in H$, $x * y^{-1} \in H$.

Une intersection de sous-groupes est un sous-groupe. Une réunion de deux sous-groupes n'en est un que si l'un contient l'autre.

## Exemples et contre-exemples

- Groupes : $(\mathbb{Z}, +)$, $(\mathbb{C}^*, \times)$, $(\mathbb{U}, \times)$, $(GL_n(\mathbb{K}), \times)$ (non abélien pour $n \geq 2$), le [[groupe-symetrique]] $S_n$ (non abélien pour $n \geq 3$).
- $(\mathbb{N}, +)$ n'est pas un groupe : $1$ n'a pas de symétrique dans $\mathbb{N}$. $(\mathbb{Z}, \times)$ non plus : $2$ n'a pas d'inverse.
- $2\mathbb{Z} \cup 3\mathbb{Z}$ n'est pas un sous-groupe de $\mathbb{Z}$ : $2 + 3 = 5$ n'y est pas.

## Erreurs classiques

- Oublier de vérifier que $H$ est non vide (ou contient le neutre).
- Vérifier la stabilité par la loi sans la stabilité par symétrique : $\mathbb{N}$ est stable par $+$ dans $\mathbb{Z}$ sans être un sous-groupe.
- Supposer la commutativité dans un groupe quelconque : $(xy)^{-1} = y^{-1}x^{-1}$, et non $x^{-1}y^{-1}$ en général.

## À l'oral

Bac+3 et bac+5 : notion de base de la partie « Groupes » du programme ; elle sert dans la leçon 14 (transformations, frises et pavages) et dans l'étude des isométries. Les groupes n'apparaissent pas comme tels dans les programmes du secondaire. Ouvre sur [[sous-groupes-de-z]], [[morphismes-groupes]] et [[anneaux-corps]].
