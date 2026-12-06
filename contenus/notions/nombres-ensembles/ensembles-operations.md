---
id: ensembles-operations
titre: "Ensembles, parties et opérations ensemblistes"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[logique-connecteurs]]"]
ouvre_sur: ["[[applications-injections-surjections]]", "[[relations-equivalence]]", "[[relations-ordre]]", "[[fonctions-generalites]]", "[[groupes-sous-groupes]]", "[[espaces-vectoriels]]", "[[experience-aleatoire]]"]
voir_aussi: ["[[quantificateurs]]", "[[image-directe-reciproque]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un ensemble. On note $x \in E$ l'appartenance d'un élément à $E$. Une partie $A$ de $E$ est **incluse** dans une partie $B$, noté $A \subset B$, si $\forall x \in A,\ x \in B$. Égalité : $A = B \iff (A \subset B \text{ et } B \subset A)$ (double inclusion). L'ensemble des parties de $E$ est noté $\mathcal{P}(E)$.

Pour $A, B \in \mathcal{P}(E)$ :

- **intersection** $A \cap B = \{x \in E \mid x \in A \text{ et } x \in B\}$ ; **réunion** $A \cup B = \{x \in E \mid x \in A \text{ ou } x \in B\}$ ;
- **différence** $A \setminus B = \{x \in A \mid x \notin B\}$ ; **complémentaire** $\overline{A} = E \setminus A$ (aussi noté $A^c$ ou $\complement_E A$) ;
- **produit cartésien** $A \times B = \{(a,b) \mid a \in A,\ b \in B\}$.

$A$ et $B$ sont **disjointes** si $A \cap B = \varnothing$. Une **partition** de $E$ est une famille de parties non vides, deux à deux disjointes, de réunion $E$.

Propriétés : $\cap$ et $\cup$ sont associatives, commutatives, distributives l'une sur l'autre ; lois de De Morgan $\overline{A \cup B} = \overline{A} \cap \overline{B}$ et $\overline{A \cap B} = \overline{A} \cup \overline{B}$ (traduction des lois de [[logique-connecteurs]]).

Au lycée, ce vocabulaire est introduit dès la seconde (intervalles, ensembles de nombres) et en probabilités (événements contraires, intersection, réunion).

## Exemples et contre-exemples

- Si $E$ a $n$ éléments, $\mathcal{P}(E)$ en a $2^n$ (voir [[cardinal-ensemble-fini]]). Pour $E = \{1,2\}$ : $\mathcal{P}(E) = \{\varnothing, \{1\}, \{2\}, \{1,2\}\}$.
- $\{1\} \in \mathcal{P}(E)$ et $\{1\} \subset E$, mais $\{1\} \notin E$ et $1 \not\subset E$ : $1$ est un élément, pas une partie.

## Erreurs classiques

- Confondre appartenance et inclusion ($x \subset A$, $\{x\} \in A$) : le rapport du jury 2026 (bac+5) indique que cette confusion est systématiquement pénalisée.
- Démontrer une égalité d'ensembles par une seule inclusion.
- Écrire $\overline{A \cap B} = \overline{A} \cap \overline{B}$.
- Confondre $\varnothing$ et $\{\varnothing\}$ (le second a un élément).

## À l'oral

Bac+3 : notion mise en jeu possible (« fonctions et partitions d'ensembles » en 2026). Bac+5 : vocabulaire utilisé dans les leçons 01 (dénombrements) et 02 (probabilités).
