---
notions: [relations-equivalence]
origine: lemme
relecture: a-relire
---

## Les trois propriétés d'une relation d'équivalence {#definition}
Réflexive ($x \,\mathcal{R}\, x$), symétrique ($x \,\mathcal{R}\, y \Rightarrow y \,\mathcal{R}\, x$), transitive ($x \,\mathcal{R}\, y$ et $y \,\mathcal{R}\, z \Rightarrow x \,\mathcal{R}\, z$).

## Classe d'équivalence et ensemble quotient {#classe}
$\bar{x} = \{y \in E \mid x \,\mathcal{R}\, y\}$ ; on a $\bar{x} = \bar{y} \iff x \,\mathcal{R}\, y$. L'ensemble des classes est le quotient $E/\mathcal{R}$.

## Classes et partitions {#partition}
Deux classes sont égales ou disjointes ; les classes forment une partition de $E$. Réciproquement, toute partition de $E$ est l'ensemble des classes de « être dans la même partie ».

## Symétrique et transitive implique-t-il réflexive ? {#reflexivite}
Non. L'argument « $x \,\mathcal{R}\, y$ et $y \,\mathcal{R}\, x$ donc $x \,\mathcal{R}\, x$ » suppose qu'un tel $y$ existe. La relation vide sur un ensemble non vide est symétrique, transitive, non réflexive.

## Définir une opération sur un quotient {#bien-definie}
Poser $\bar{a} + \bar{b} = \overline{a + b}$ n'a de sens que si le résultat ne dépend pas des représentants : si $a \equiv a'$ et $b \equiv b'$, il faut $a + b \equiv a' + b'$.
