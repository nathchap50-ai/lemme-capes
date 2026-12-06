---
notions: [ensembles-operations]
origine: lemme
relecture: a-relire
---

## Appartenance ou inclusion : $E = \{1, 2\}$, que dire de $1$, $\{1\}$, $\varnothing$ ? {#appartenance}
$1 \in E$, $\{1\} \subset E$, $\{1\} \in \mathcal{P}(E)$, $\varnothing \subset E$. En revanche $\{1\} \notin E$ et « $1 \subset E$ » n'a pas de sens.

## Démontrer une égalité d'ensembles $A = B$ {#double-inclusion}
Par double inclusion : $A \subset B$ (tout élément de $A$ est dans $B$) et $B \subset A$. Une seule inclusion ne suffit pas.

## Lois de De Morgan pour les complémentaires {#de-morgan}
$\overline{A \cup B} = \overline{A} \cap \overline{B}$ et $\overline{A \cap B} = \overline{A} \cup \overline{B}$ : le passage au complémentaire échange $\cup$ et $\cap$.

## Distributivité de $\cap$ et $\cup$ {#distributivite}
$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ et $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$.

## Combien de parties a un ensemble à $n$ éléments ? {#parties}
$2^n$ : chaque élément est dans la partie ou n'y est pas. $\mathcal{P}(\{1, 2\}) = \{\varnothing, \{1\}, \{2\}, \{1, 2\}\}$.

## Définition d'une partition de $E$ {#partition}
Une famille de parties **non vides**, **deux à deux disjointes**, dont la **réunion** est $E$.

## $\varnothing$ et $\{\varnothing\}$ {#vide}
$\varnothing$ n'a aucun élément ; $\{\varnothing\}$ en a un, l'ensemble vide. $\mathcal{P}(\varnothing) = \{\varnothing\}$.
