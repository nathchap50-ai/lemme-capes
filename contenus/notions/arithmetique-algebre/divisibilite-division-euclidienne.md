---
id: divisibilite-division-euclidienne
titre: "Divisibilité et division euclidienne dans Z"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[entiers-naturels]]"]
ouvre_sur: ["[[criteres-divisibilite]]", "[[nombres-premiers]]", "[[pgcd-ppcm]]", "[[congruences]]", "[[ordre-element-lagrange]]"]
voir_aussi: []
origine: lemme
relecture: a-relire
---

## Définition

Soit $a, b \in \mathbb{Z}$. On dit que $b$ **divise** $a$, et l'on note $b \mid a$, s'il existe $k \in \mathbb{Z}$ tel que $a = kb$. On dit aussi que $a$ est un **multiple** de $b$, ou que $b$ est un **diviseur** de $a$.

Propriétés de base, pour $a, b, c \in \mathbb{Z}$ :

- si $b \mid a$ et $c \mid b$, alors $c \mid a$ ;
- si $c \mid a$ et $c \mid b$, alors $c \mid ua + vb$ pour tous $u, v \in \mathbb{Z}$ ;
- si $b \mid a$ et $a \neq 0$, alors $|b| \leq |a|$ ;
- si $a \mid b$ et $b \mid a$, alors $|a| = |b|$.

## Énoncé (division euclidienne)

Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Il existe un **unique** couple $(q, r) \in \mathbb{Z}^2$ tel que
$$
a = bq + r \quad \text{et} \quad 0 \leq r < b.
$$
$q$ est le quotient, $r$ le reste. On a $b \mid a$ si et seulement si $r = 0$.

L'existence repose sur la propriété de bon ordre de $\mathbb{N}$ (voir [[entiers-naturels]]) : on prend $r$ le plus petit élément de $\{a - bk,\ k \in \mathbb{Z}\} \cap \mathbb{N}$, ensemble non vide. On peut aussi prendre $q = \lfloor a/b \rfloor$. L'unicité vient de ce que deux restes diffèrent d'un multiple de $b$ de valeur absolue $< b$.

## Exemples et contre-exemples

- Division de $-17$ par $5$ : $-17 = 5 \times (-4) + 3$, donc $q = -4$ et $r = 3$ (et non $q = -3$, $r = -2$).
- $0$ est divisible par tout entier ; $0$ ne divise que $0$.
- $b \mid ac$ n'entraîne pas $b \mid a$ ou $b \mid c$ : $6 \mid 4 \times 3$ mais $6 \nmid 4$ et $6 \nmid 3$ (voir [[lemme-de-gauss]] et [[nombres-premiers]]).

## Erreurs classiques

- Oublier la condition $0 \leq r < b$ : l'égalité $23 = 4 \times 5 + 3 = 4 \times 4 + 7$ ne donne qu'une division euclidienne, celle avec le reste $3$.
- Donner un reste négatif pour un dividende négatif.
- Confondre « $b$ divise $a$ » et « $b/a$ » : $b \mid a$ est une relation (vraie ou fausse), pas un nombre.

## À l'oral

Bac+5 : socle des leçons 06 (multiples et diviseurs) et 08 (congruences). Au collège, la division euclidienne est vue en cycle 3 avec des entiers naturels ; l'énoncé dans $\mathbb{Z}$ relève de l'option mathématiques expertes de terminale. Ouvre sur [[congruences]], [[pgcd-ppcm]] et [[criteres-divisibilite]].
