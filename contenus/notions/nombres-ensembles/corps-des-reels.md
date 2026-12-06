---
id: corps-des-reels
titre: "Le corps ordonné des réels"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[construction-z-q]]", "[[relations-ordre]]"]
ouvre_sur: ["[[borne-superieure]]", "[[propriete-archimede-partie-entiere]]"]
voir_aussi: ["[[nombres-irrationnels]]", "[[valeur-absolue-intervalles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Présentation axiomatique : $\mathbb{R}$ est un corps commutatif $(\mathbb{R}, +, \times)$ muni d'une relation d'ordre **totale** $\leq$ compatible avec les opérations :

- $\forall (x,y,z) \in \mathbb{R}^3,\ x \leq y \Rightarrow x + z \leq y + z$ ;
- $\forall (x,y) \in \mathbb{R}^2,\ (0 \leq x \text{ et } 0 \leq y) \Rightarrow 0 \leq xy$ ;

et qui vérifie l'**axiome de la borne supérieure** : toute partie non vide et majorée de $\mathbb{R}$ admet une borne supérieure (voir [[borne-superieure]]).

On admet qu'un tel corps existe (constructions par coupures de Dedekind ou par suites de Cauchy de rationnels) et qu'il est unique à isomorphisme près. Il contient $\mathbb{Q}$ comme sous-corps.

## Énoncé

Conséquences des axiomes de corps ordonné (déjà vraies dans $\mathbb{Q}$) :

1. $x \leq y$ et $z \geq 0$ impliquent $xz \leq yz$ ; si $z \leq 0$, l'inégalité change de sens.
2. Pour tout $x$, $x^2 \geq 0$ ; en particulier $1 > 0$.
3. Si $0 < x \leq y$, alors $0 < \frac{1}{y} \leq \frac{1}{x}$.

Conséquences propres à $\mathbb{R}$ (axiome de la borne supérieure) : [[propriete-archimede-partie-entiere|propriété d'Archimède]], existence de la partie entière, théorème de la limite monotone, existence de $\sqrt{2}$ comme borne supérieure de $\{x \in \mathbb{Q}_+ \mid x^2 \leq 2\}$.

## Exemples et contre-exemples

- $\mathbb{Q}$ est un corps totalement ordonné, mais ne vérifie pas l'axiome de la borne supérieure : $\{x \in \mathbb{Q} \mid x^2 < 2\}$ est non vide, majorée par $2$, et n'a pas de borne supérieure dans $\mathbb{Q}$ (elle vaudrait $\sqrt{2}$, irrationnel ; voir [[nombres-irrationnels]]).
- $\mathbb{C}$ ne peut pas être muni d'un ordre total compatible avec ses opérations : on aurait $i^2 \geq 0$ et $1 > 0$, donc $0 = i^2 + 1 > 0$.

## Erreurs classiques

- Multiplier une inégalité par un nombre dont le signe n'est pas connu.
- Passer à l'inverse sans vérifier que les deux membres sont de même signe strict.
- Écrire des inégalités entre nombres complexes non réels.
- Croire que l'axiome de la borne supérieure concerne toute partie de $\mathbb{R}$ : il faut une partie **non vide** et **majorée**.

## À l'oral

Bac+3 et bac+5 : la présentation axiomatique de $\mathbb{R}$ est au programme des écrits. À l'oral bac+5, elle donne le recul attendu dans les leçons 28 (suites, limites) et 31 (théorème des valeurs intermédiaires), dont les preuves reposent sur la borne supérieure.
