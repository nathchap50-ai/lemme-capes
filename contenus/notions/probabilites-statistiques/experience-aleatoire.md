---
id: experience-aleatoire
titre: "Expérience aléatoire, univers et événements"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]"]
ouvre_sur: ["[[espaces-probabilises-finis]]", "[[simulation-aleatoire]]"]
voir_aussi: ["[[ensembles-operations]]", "[[logique-connecteurs]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **expérience aléatoire** est une expérience dont on connaît l'ensemble des résultats possibles sans pouvoir prédire lequel se produira. On la modélise par :

- un **univers** $\Omega$, ensemble des issues (résultats possibles) ;
- des **événements**, parties de $\Omega$. Dans le cas fini, toute partie de $\Omega$ est un événement ; dans le cas général, les événements forment une tribu (voir [[espaces-probabilises-generaux]]).

Un événement $A$ est **réalisé** si l'issue obtenue $\omega$ appartient à $A$. Vocabulaire et opérations :

| Langage probabiliste | Langage ensembliste |
|---|---|
| événement certain, impossible | $\Omega$, $\varnothing$ |
| événement élémentaire | singleton $\{\omega\}$ |
| contraire de $A$ | $\overline{A}=\Omega\setminus A$ |
| $A$ et $B$ | $A\cap B$ |
| $A$ ou $B$ (non exclusif) | $A\cup B$ |
| $A$ implique $B$ | $A\subset B$ |
| $A$ et $B$ incompatibles | $A\cap B=\varnothing$ |

Un **système complet d'événements** est une famille finie $(A_1,\dots,A_n)$ d'événements deux à deux incompatibles dont la réunion est $\Omega$ (on demande souvent aussi $A_i\neq\varnothing$, ou $P(A_i)>0$ pour conditionner).

## Exemples et contre-exemples

- Deux lancers d'un dé : $\Omega=\llbracket 1,6\rrbracket^2$, $36$ issues. « La somme vaut $7$ » est l'événement $\{(1,6),(2,5),\dots,(6,1)\}$, à $6$ éléments.
- Le choix de $\Omega$ n'est pas unique : pour la somme de deux dés, on peut prendre $\llbracket 2,12\rrbracket$, mais les issues n'y sont plus équiprobables.

## Erreurs classiques

- Confondre issue et événement, ou écrire $P(\omega)$ pour $P(\{\omega\})$ sans l'avoir convenu.
- Confondre « incompatibles » et « contraires » : $A$ et $\overline{A}$ sont incompatibles, mais deux événements incompatibles ne sont pas forcément contraires (« obtenir $1$ » et « obtenir $2$ » avec un dé).
- Confondre « incompatibles » et « indépendants » (voir [[independance-evenements]]).
- Ne pas expliciter l'univers avant de dénombrer.

## À l'oral

Leçon 02 (expérience aléatoire, probabilité, probabilité conditionnelle). Au collège (cycle 4), le vocabulaire « issue », « événement », « événement contraire » est introduit sur des expériences simples ; la traduction ensembliste est travaillée en seconde.
