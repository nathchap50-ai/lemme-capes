---
id: lecon-plan-lecon-3
type: oral-lecon
titre: "Leçon 02 : expérience aléatoire, probabilité, probabilité conditionnelle"
notions: [lecon-plan, experience-aleatoire, probabilites-conditionnelles]
geste: expliquer-oral
difficulte: 2
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [reciter-cours-au-lieu-de-plan, definition-vs-propriete]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 02, *Expérience aléatoire, probabilité, probabilité conditionnelle* (liste des leçons, rapport du jury bac+5 2026, p. 17).

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes. Précise les niveaux visés (de la seconde à la première spécialité), donne les définitions et propriétés avec leur statut, des exemples et des exercices, et propose au moins trois développements.

## Indices
1. Le titre a trois mots : la **modélisation** d'une expérience, le **calcul** de probabilités, le **conditionnement**. Chacun mérite une partie.
2. Pense aux liens fréquence-probabilité (simulation) et aux représentations (tableau, arbre).
3. Prévois la distinction indépendance / incompatibilité : le jury la demande souvent.

## Étape clé
Montrer que la probabilité est un **modèle** choisi pour une expérience (hypothèse d'équiprobabilité, ou estimation par les fréquences), et que la probabilité conditionnelle est un changement d'univers de référence, pas une nouvelle notion isolée.

## Corrigé

**Niveaux.** Seconde (modèle probabiliste, univers fini, événements, équiprobabilité, simulation) et première spécialité (probabilités conditionnelles, arbres, probabilités totales, indépendance). Prérequis du collège : fréquences, vocabulaire des expériences aléatoires.

**I. Modéliser une expérience aléatoire**

1. **Définitions.** Expérience aléatoire, issue, univers $\Omega$ fini, événement (partie de $\Omega$), événements élémentaires ; $A \cap B$, $A \cup B$, $\overline{A}$ ; événements incompatibles ([[experience-aleatoire]]).
2. **Définition.** Une loi de probabilité sur $\Omega = \{\omega_1, \dots, \omega_n\}$ est une famille de réels $p_i \geq 0$ de somme $1$ ; $P(A)$ est la somme des $p_i$ pour $\omega_i \in A$.
3. **Équiprobabilité** : $P(A) = \frac{\text{card}(A)}{\text{card}(\Omega)}$ ([[equiprobabilite]]). **Exemple** : deux dés équilibrés, $P(\text{« somme } = 7\text{ »}) = \frac{6}{36} = \frac16$. **Exercice** (erreur classique) : on lance deux pièces ; la probabilité d'obtenir « une pile et une face » vaut-elle $\frac13$ ? Le bon univers distingue les deux pièces : la réponse est $\frac12$.
4. **Fréquences et probabilité.** Fluctuation d'échantillonnage, stabilisation des fréquences (énoncé intuitif de la loi des grands nombres, [[loi-grands-nombres]]) ; simulation en Python d'un lancer de dé ([[simulation-aleatoire]]).

**II. Calculer des probabilités**

1. **Propriétés.** $P(\overline{A}) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (démontrée à partir de la définition, en découpant $A \cup B$ en parties disjointes).
2. **Représentations** : tableau à double entrée, arbre de dénombrement.
3. **Exercice (chevalier de Méré).** Comparer la probabilité d'obtenir au moins un 6 en lançant 4 fois un dé, $1 - \left(\frac56\right)^4 \approx 0{,}518$, et celle d'obtenir au moins un double 6 en lançant 24 fois deux dés, $1 - \left(\frac{35}{36}\right)^{24} \approx 0{,}491$. Passage par l'événement contraire.

**III. Probabilités conditionnelles (première)**

1. **Définition.** Si $P(A) \neq 0$, $P_A(B) = \frac{P(A \cap B)}{P(A)}$ ([[probabilites-conditionnelles]]). Interprétation : on restreint l'univers à $A$. **Propriété** : $P_A$ est une loi de probabilité.
2. **Arbres pondérés** ([[arbres-ponderes]]) : la somme des probabilités issues d'un nœud vaut $1$ ; la probabilité d'un chemin est le produit des probabilités de ses branches ($P(A \cap B) = P(A) \times P_A(B)$).
3. **Formule des probabilités totales** pour une partition $A_1, \dots, A_n$ de $\Omega$ ([[probabilites-totales]]).
4. **Exercice (test de dépistage)** : maladie de prévalence 2 %, test positif chez 95 % des malades et 10 % des non-malades. $P(T) = 0{,}117$ et $P_T(M) = \frac{0{,}019}{0{,}117} \approx 0{,}16$ : inverser le conditionnement change tout.
5. **Indépendance.** **Définition** : $A$ et $B$ sont indépendants si $P(A \cap B) = P(A)\,P(B)$ ; si $P(A) \neq 0$, cela équivaut à $P_A(B) = P(B)$ ([[independance-evenements]]). **Propriété** : si $A$ et $B$ sont indépendants, $A$ et $\overline{B}$ le sont.

**Développements proposés.**
- (a) Formule des probabilités totales et exercice du test de dépistage, avec une lecture en effectifs (sur 10 000 personnes).
- (b) Indépendance de $A$ et $\overline{B}$ : $P(A \cap \overline{B}) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)\,P(\overline{B})$.
- (c) Le problème du chevalier de Méré.
- (d) Simulation d'une expérience et comparaison fréquence / probabilité, avec un programme Python.

## Questions du jury
1. Deux événements incompatibles peuvent-ils être indépendants ?
2. Démontrez que $P_A$ est une probabilité sur $\Omega$.
3. Pourquoi multiplie-t-on les probabilités le long d'un chemin d'un arbre ? Quelle propriété justifie cette règle ?
4. Comment justifier l'hypothèse d'équiprobabilité dans une situation concrète ?
5. Énoncez la loi des grands nombres sous une forme que vous pourriez démontrer.
6. Un élève dit : « Pile est sorti cinq fois de suite, face a plus de chances de sortir maintenant. » Que lui répondez-vous ?
7. Comment présenteriez-vous la formule de Bayes à partir d'un arbre ?
8. Que devient la définition de l'indépendance pour trois événements ?
9. Quelle différence faites-vous entre $P(A \cap B)$ et $P_A(B)$ sur un arbre ? Quelle erreur d'élève cela permet-il d'anticiper ?
10. Comment simuler en Python une expérience de Bernoulli de paramètre $p$ ?

## Erreurs fréquentes
- Plan qui commence par du dénombrement (c'est l'objet de la leçon 01) et néglige la modélisation.
- Confondre indépendance et incompatibilité.
- Énoncer $P_A(B)$ sans l'hypothèse $P(A) \neq 0$.
- Présenter les règles de l'arbre comme des définitions sans les relier à la formule $P(A \cap B) = P(A)\,P_A(B)$.
- Donner une loi des grands nombres vague (« la fréquence tend vers la probabilité ») sans préciser le cadre si le jury demande d'aller plus loin.
