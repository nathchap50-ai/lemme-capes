---
id: relations-ordre
titre: "Relations d'ordre"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]"]
ouvre_sur: ["[[entiers-naturels]]", "[[corps-des-reels]]"]
voir_aussi: ["[[relations-equivalence]]", "[[borne-superieure]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une relation binaire $\preccurlyeq$ sur un ensemble $E$ est une **relation d'ordre** si elle est :

- **réflexive** : $\forall x \in E,\ x \preccurlyeq x$ ;
- **antisymétrique** : $\forall (x,y) \in E^2,\ (x \preccurlyeq y \text{ et } y \preccurlyeq x) \Rightarrow x = y$ ;
- **transitive** : $\forall (x,y,z) \in E^3,\ (x \preccurlyeq y \text{ et } y \preccurlyeq z) \Rightarrow x \preccurlyeq z$.

L'ordre est **total** si deux éléments sont toujours comparables ($x \preccurlyeq y$ ou $y \preccurlyeq x$), **partiel** sinon.

Vocabulaire, pour une partie $A$ de $E$ :

- $M$ est un **majorant** de $A$ si $\forall a \in A,\ a \preccurlyeq M$ ;
- $A$ admet un **plus grand élément** (ou maximum) s'il existe un majorant de $A$ qui **appartient** à $A$ ; il est alors unique (antisymétrie) ;
- la **borne supérieure** de $A$, si elle existe, est le plus petit élément de l'ensemble des majorants de $A$ (voir [[borne-superieure]]).

Définitions symétriques : minorant, plus petit élément, borne inférieure.

## Exemples et contre-exemples

- $\leq$ sur $\mathbb{R}$ est un ordre total.
- L'inclusion sur $\mathcal{P}(E)$ est un ordre, partiel dès que $E$ a au moins deux éléments : $\{1\}$ et $\{2\}$ ne sont pas comparables.
- La divisibilité sur $\mathbb{N}^*$ est un ordre partiel ; sur $\mathbb{Z}^*$, elle n'est pas antisymétrique ($2 \mid -2$ et $-2 \mid 2$).
- Pour l'inclusion, $\{\{1\},\{2\}\}$ n'a pas de plus grand élément mais a une borne supérieure, $\{1,2\}$.

## Erreurs classiques

- Confondre antisymétrie et « non symétrie ».
- Confondre plus grand élément et borne supérieure : $[0,1[$ a pour borne supérieure $1$ dans $\mathbb{R}$, mais pas de plus grand élément.
- Nier « $x \preccurlyeq y$ » en « $y \preccurlyeq x$ » dans un ordre partiel : deux éléments peuvent n'être comparables dans aucun sens.
- Parler du maximum d'une partie sans en justifier l'existence.

## À l'oral

Bac+3 : notion mise en jeu possible (ordres usuels, majorants, bornes). Bac+5 : intervient dans la leçon 28 (suites monotones, théorème de la limite monotone).
