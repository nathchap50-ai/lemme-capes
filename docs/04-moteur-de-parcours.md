# 4. Moteur de parcours

Le moteur répond chaque matin à une question : **quelle séance proposer aujourd'hui, et pourquoi ?**

## 4.1 Entrées

- Le **profil d'épreuves** : date cible, périmètre de notions, coefficients.
- Les **disponibilités** : jours, durée par jour, pauses, jours fériés, dates bloquées.
- Le **graphe de notions** : prérequis et liens « ouvre sur ».
- L'**historique des tentatives** (§ 4.4).
- L'**état de mémoire** de chaque élément révisable (cartes, notions), calculé par l'algorithme de répétition espacée.

## 4.2 Planification à deux échelles

**Macro : les phases jusqu'au concours.** Le temps disponible est découpé en trois phases, dont les proportions s'adaptent :

1. *Découvrir* (~45 %) : parcourir toutes les notions du périmètre, dans l'ordre des prérequis, en alternant les domaines.
2. *Croiser* (~30 %) : exercices qui mêlent plusieurs chapitres, démonstrations longues, premières questions d'annales.
3. *Sujets* (~25 %) : annales chronométrées, oraux blancs, reprises ciblées. Une marge de 1 à 2 jours est réservée avant les écrits.

Le temps accordé à chaque domaine est pondéré par son poids dans les épreuves et par les faiblesses mesurées. En Croiser et Sujets, chaque domaine reçoit une part des séances proportionnelle à poids × (1 + faiblesse) × nombre de notions vues ; le jour revient au domaine le plus en retard sur sa part, jamais deux jours de suite le même quand il y a le choix. Tous les domaines reviennent donc, l'analyse plus souvent.

**Micro : la séance du jour.** On assemble 2 à 4 étapes dans le budget de temps, dans cet ordre de priorité :

1. les **révisions arrivées à échéance** (répétition espacée), plafonnées à environ 40 % du temps ;
2. les **erreurs à retenter** dont la date est venue ;
3. la **nouveauté** prévue par la phase ;
4. une **activité de geste** (rédaction, oral) si la semaine en manque.

La séance garde **une seule notion principale**, pour que son titre reste lisible.

## 4.3 Répétition espacée

- L'algorithme proposé est **FSRS** (Free Spaced Repetition Scheduler), open source, avec des implémentations disponibles (`ts-fsrs` en TypeScript, `fsrs-rs` en Rust).
- Il s'applique aux flashcards, et aux notions entières à travers leurs exercices.
- La rétention cible est d'environ 90 %, à réduire automatiquement si la charge quotidienne dépasse le budget.
- Contrainte de date : aucune révision n'est planifiée après les écrits. Les intervalles sont tronqués pour que chaque notion revienne au moins une fois pendant la phase « Sujets ».

## 4.4 Ce qu'on enregistre à chaque tentative

| Champ | Exemple | Pourquoi |
|---|---|---|
| notion(s) | `extremum-local` | Rattacher la tentative au graphe |
| geste | `rediger-preuve` | Remplir la matrice de progression |
| résultat | réussi / partiel / échoué | |
| autonomie | seul / indice / étape fragile / corrigé consulté | Une réussite aidée vaut moins |
| nouveauté | exercice inédit / déjà vu | Distinguer le par-cœur de la compréhension |
| délai | jours depuis la dernière exposition à la notion | Une réussite à distance prouve la rétention |
| contexte | séance / entraînement libre / sujet chronométré | |
| confusion(s) | `croissante-implique-pas-extremum` | Alimenter le carnet d'erreurs |
| origine de la correction | jury / relu / IA | Traçabilité |

## 4.5 Niveaux de la matrice de progression

Pour chaque couple (domaine, geste), on retient la **meilleure preuve récente** :

| Niveau | Condition |
|---|---|
| · Non abordé | aucune tentative |
| ○ Abordé | au moins une tentative, quel que soit le résultat |
| ◐ En cours | réussite avec aide, **ou** réussite seul mais sur un exercice déjà vu ou moins de 2 jours après le cours |
| ● Acquis | réussite **seul**, sur un exercice **inédit**, **≥ 3 jours** après la dernière exposition, et pas d'échec depuis |

Un « Acquis » redescend à « En cours » après un échec sur la même notion et le même geste. L'interface montre toujours la tentative qui justifie le niveau (« pourquoi ce niveau ? »).

## 4.6 Réorganisation

- **Séance non faite** : son contenu repasse dans la file. Les révisions passent avant les nouveautés et on ne double jamais la charge du lendemain (plafond : 1,3 fois le budget).
- **Absence de N jours** : 1 séance de reprise (rappels ciblés), puis une montée progressive (60 %, 80 %, 100 % du budget). Si le retard devient irréaliste, l'app propose explicitement de survoler certaines notions et dit lesquelles.
- **Difficulté** : après 2 échecs sur une notion, la prochaine étape propose dans l'ordre une autre explication, un exemple plus simple, puis le prérequis le plus faible du graphe.
- **Changement de profil** : l'historique est conservé et le plan futur recalculé.

## 4.7 Explicabilité

Chaque proposition porte une **raison courte**, produite par des règles (pas par l'IA) :

- « Vue il y a 6 jours : révision prévue. »
- « Erreur du 30 nov. : à retenter aujourd'hui. »
- « Prérequis de la notion qui t'a posé problème hier. »
