---
id: relations-equivalence
titre: "Relations d'équivalence"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]"]
ouvre_sur: ["[[construction-z-q]]", "[[congruences]]"]
voir_aussi: ["[[anneaux-z-nz]]", "[[relations-ordre]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **relation binaire** $\mathcal{R}$ sur un ensemble $E$ est une partie de $E \times E$ ; on note $x \,\mathcal{R}\, y$ pour $(x,y) \in \mathcal{R}$. Elle est une **relation d'équivalence** si elle est :

- **réflexive** : $\forall x \in E,\ x \,\mathcal{R}\, x$ ;
- **symétrique** : $\forall (x,y) \in E^2,\ x \,\mathcal{R}\, y \Rightarrow y \,\mathcal{R}\, x$ ;
- **transitive** : $\forall (x,y,z) \in E^3,\ (x \,\mathcal{R}\, y \text{ et } y \,\mathcal{R}\, z) \Rightarrow x \,\mathcal{R}\, z$.

La **classe d'équivalence** de $x$ est $\bar{x} = \{y \in E \mid x \,\mathcal{R}\, y\}$. L'ensemble des classes est l'**ensemble quotient** $E/\mathcal{R}$.

## Énoncé

1. Pour $x, y \in E$ : $\bar{x} = \bar{y} \iff x \,\mathcal{R}\, y$, et deux classes sont soit égales, soit disjointes.
2. Les classes d'équivalence forment une **partition** de $E$ (parties non vides, deux à deux disjointes, de réunion $E$). Réciproquement, toute partition de $E$ est l'ensemble des classes de la relation « être dans la même partie ».

## Exemples et contre-exemples

- Pour $n \in \mathbb{N}^*$, la congruence modulo $n$ sur $\mathbb{Z}$ (voir [[congruences]]) : $a \equiv b \pmod n \iff n \mid b - a$. Il y a $n$ classes, $\bar{0}, \dots, \overline{n-1}$ ; le quotient est $\mathbb{Z}/n\mathbb{Z}$ (voir [[anneaux-z-nz]]).
- Sur $\mathbb{Z} \times \mathbb{Z}^*$, $(a,b) \sim (c,d) \iff ad = bc$ : ses classes sont les rationnels (voir [[construction-z-q]]).
- La relation $\leq$ sur $\mathbb{R}$ est réflexive et transitive mais pas symétrique ; la relation « $|x - y| \leq 1$ » est réflexive et symétrique mais pas transitive ($0$, $1$, $2$).

## Erreurs classiques

- Oublier un des trois axiomes, souvent la réflexivité.
- Croire que la symétrie et la transitivité entraînent la réflexivité : l'argument « $x \,\mathcal{R}\, y$ et $y \,\mathcal{R}\, x$ donc $x \,\mathcal{R}\, x$ » suppose qu'un tel $y$ existe. La relation vide sur un ensemble non vide est symétrique et transitive sans être réflexive.
- Définir une opération sur le quotient à partir de représentants sans vérifier qu'elle ne dépend pas du représentant choisi.

## À l'oral

Bac+5 : leçon 08 (congruences). Bac+3 : notion mise en jeu possible (classes, partitions, quotients).
