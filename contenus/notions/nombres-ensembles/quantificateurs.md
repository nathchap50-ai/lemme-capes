---
id: quantificateurs
titre: "Quantificateurs"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[logique-connecteurs]]"]
ouvre_sur: ["[[negation-contraposee]]", "[[applications-injections-surjections]]"]
voir_aussi: ["[[limite-suite]]", "[[continuite-uniforme]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un ensemble et $P(x)$ une assertion qui dépend d'un élément $x$ de $E$.

- $\forall x \in E,\ P(x)$ : « pour tout $x$ de $E$, $P(x)$ est vraie ».
- $\exists x \in E,\ P(x)$ : « il existe au moins un $x$ de $E$ tel que $P(x)$ ». Pour « il existe un unique », on écrit $\exists !$.

Négations :

$$
\text{non}\,(\forall x \in E,\ P(x)) \iff \exists x \in E,\ \text{non}\,P(x),
$$

$$
\text{non}\,(\exists x \in E,\ P(x)) \iff \forall x \in E,\ \text{non}\,P(x).
$$

La variable quantifiée est **muette** : $\forall x \in E,\ P(x)$ et $\forall t \in E,\ P(t)$ disent la même chose.

**Ordre des quantificateurs.** Deux quantificateurs de même nature commutent. En revanche, $\exists y,\ \forall x,\ P(x,y)$ implique $\forall x,\ \exists y,\ P(x,y)$, mais la réciproque est fausse en général : dans le second énoncé, $y$ peut dépendre de $x$.

Le lycée introduit les quantificateurs dans le langage courant (« pour tout réel $x$ », « il existe ») ; les symboles $\forall$ et $\exists$ sont utilisés surtout dans le supérieur.

## Exemples et contre-exemples

- $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ est vraie ($y = x+1$). En revanche $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ est fausse : pour $x = y$, on n'a pas $y > y$.
- Négation de « $(u_n)$ est majorée », c'est-à-dire de $\exists M \in \mathbb{R},\ \forall n \in \mathbb{N},\ u_n \leq M$ : $\forall M \in \mathbb{R},\ \exists n \in \mathbb{N},\ u_n > M$.

## Erreurs classiques

- Intervertir $\forall$ et $\exists$ : c'est l'erreur qui sépare continuité et [[continuite-uniforme|continuité uniforme]], ou qui fait choisir un rang $N$ indépendant de $\varepsilon$ dans une preuve de [[limite-suite|limite]].
- Nier une inégalité large en inégalité large : la négation de $u_n \leq M$ est $u_n > M$.
- Écrire un quantificateur après l'assertion qu'il gouverne (« $u_n \leq M,\ \forall n$ ») puis l'oublier lors de la négation.
- Laisser une variable libre (non quantifiée) dans un énoncé, ou réutiliser une lettre déjà fixée.

## À l'oral

Bac+5 : leçon 42 (types de raisonnement), et toute leçon d'analyse (28, 30, 31). Bac+3 : le rapport 2026 attend que l'on sache écrire avec quantificateurs qu'une application est ou n'est pas injective, surjective (voir [[applications-injections-surjections]]).
