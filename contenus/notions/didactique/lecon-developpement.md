---
id: lecon-developpement
titre: "La leçon : le développement"
domaine: didactique
programmes: [lycee, college]
profils: [capes-ext-bac5-2027]
prerequis: ["[[lecon-plan]]"]
ouvre_sur: ["[[lecon-echange]]"]
voir_aussi: ["[[trace-ecrite]]", "[[rediger-copie]]", "[[nombres-irrationnels]]"]
origine: lemme
relecture: a-relire
---

## Ce qui est attendu

Après le plan, le jury choisit **un élément significatif** du plan (une démonstration, un exercice, une partie) que tu développes pendant **dix minutes au plus**, sans intervention de sa part. L'objectif est d'apprécier ta capacité à rédiger rigoureusement un énoncé, à mener une démonstration complète ou la correction d'un exercice, comme devant une classe mais avec la profondeur d'un professeur. Une « vague idée générale » ne suffit pas (rapport bac+5 2026, p. 38).

Deux règles du jury à garder en tête :

- **N'importe quelle partie du plan peut être choisie.** Proposer un seul développement possible, ou des exercices trop élémentaires, est mal perçu.
- **Toute propriété énoncée doit pouvoir être démontrée**, y compris si elle est admise dans le programme du niveau visé : on peut t'en demander une preuve de niveau supérieur.

## Méthode

1. **Rappeler l'énoncé** au tableau, hypothèses complètes, avec le niveau visé.
2. **Annoncer la stratégie** en une phrase (« raisonnons par l'absurde », « on se ramène à la forme canonique »).
3. **Rédiger** les étapes au tableau, en parlant en même temps ; écrire ce qu'un élève devrait avoir dans son cahier, dire à l'oral le reste.
4. **Signaler** où chaque hypothèse sert, et donner si possible un contre-exemple qui montre qu'elle est nécessaire.
5. **Conclure** en revenant à l'énoncé, puis en une phrase sur l'usage du résultat dans la suite.

Utilise le tableau de façon organisée (une colonne pour l'énoncé, une pour la preuve) et réserve l'ordinateur à une illustration utile (figure GeoGebra, programme Python).

## Exemples

**Développement possible pour la leçon 42 (types de raisonnement) : $\sqrt2$ est irrationnel** ([[nombres-irrationnels]]).

Raisonnons par l'absurde. Supposons $\sqrt2 = \dfrac{p}{q}$ avec $p \in \mathbb{N}$, $q \in \mathbb{N}^*$ et la fraction irréductible. Alors $p^2 = 2q^2$, donc $p^2$ est pair, donc $p$ est pair (par contraposée : le carré d'un impair est impair). Écrivons $p = 2k$ avec $k \in \mathbb{N}$ : $4k^2 = 2q^2$, soit $q^2 = 2k^2$, donc $q$ est pair. Alors $2$ divise $p$ et $q$, ce qui contredit l'irréductibilité. Donc $\sqrt2$ n'est pas rationnel.

Points que le jury peut relever : pourquoi peut-on supposer la fraction irréductible (existence d'une forme irréductible, liée au PGCD), le lemme « $p^2$ pair implique $p$ pair » doit être démontré et non affirmé, et l'on dit « 2 divise $p$ » et non « $p$ divise 2 » (confusion relevée dans le rapport bac+5 2025, p. 31).

**Développement possible pour la leçon 31 (TVI)** : la preuve par dichotomie du théorème des valeurs intermédiaires, en construisant deux suites adjacentes ([[theoreme-valeurs-intermediaires]], [[suites-adjacentes]]). Elle se relie naturellement à un algorithme Python.

## Erreurs classiques

- **Relire ses notes** au lieu d'expliquer ; le jury évalue la capacité à s'en détacher.
- **Réécrire au tableau tout le plan** ou l'énoncé complet de l'exercice : on perd des minutes précieuses.
- **Preuve circulaire** : utiliser le résultat à démontrer (à propos du calcul de valeurs remarquables du sinus et du cosinus, le rapport bac+5 2026 relève des preuves qui utilisent la valeur qu'il fallait établir, ou de simples constats visuels).
- **Développement trop court** : trois minutes de calcul, puis le silence. Prévoir des prolongements (cas d'égalité, généralisation, contre-exemple).

## À l'oral

Prépare pour chaque leçon de la liste au moins deux développements de difficultés différentes, et entraîne-toi à les exposer en neuf minutes chrono. Le jury peut aussi demander à ce moment d'écrire la trace écrite des élèves ([[trace-ecrite]]).
