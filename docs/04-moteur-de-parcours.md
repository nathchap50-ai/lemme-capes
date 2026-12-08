# 4. Moteur de parcours

Le moteur répond à une question : **quelle est la prochaine séance de mon chemin, et pourquoi ?**

Le moteur est fait de fonctions pures (`app/src/lib/moteur/`) : une seule entrée (`EntreeMoteur`), aucun accès aux données ni à l'interface.

## 4.1 Entrées

- Le **profil d'épreuves** : date cible, périmètre de notions, coefficients.
- Le **chemin** suivi (§ 4.2 bis) et le **temps par semaine** (ou, à défaut, les jours et la durée par jour).
- Les **disponibilités** : jours, durée par jour, pauses, jours fériés, dates bloquées. Elles ne servent plus qu'à placer les **repères** du rythme conseillé.
- Le **positionnement** de la mise en route : les étapes déjà validées.
- Le **graphe de notions** : prérequis et liens « ouvre sur ».
- L'**historique des tentatives** (§ 4.4).
- L'**état de mémoire** de chaque élément révisable (cartes, notions), calculé par l'algorithme de répétition espacée.

## 4.2 Planification à deux échelles

**Macro : les phases jusqu'au concours.** Le temps disponible est découpé en trois phases, dont les proportions s'adaptent :

1. *Programme* (~45 %, identifiant `decouvrir`) : passer toutes les notions du périmètre, dans l'ordre des prérequis, en alternant les domaines. La candidate connaît déjà l'essentiel : chaque notion est d'abord **testée**, la fiche ne sert qu'en cas de question manquée.
2. *Mélanges* (~30 %, identifiant `croiser`) : exercices qui mêlent plusieurs chapitres, démonstrations longues, premières questions d'annales.
3. *Sujets* (~25 %) : annales chronométrées, oraux blancs, reprises ciblées. Une marge de 1 à 2 jours est réservée avant les écrits.

Le temps accordé à chaque domaine est pondéré par son poids dans les épreuves et par les faiblesses mesurées. En Croiser et Sujets, chaque domaine reçoit une part des séances proportionnelle à poids × (1 + faiblesse) × √(nombre de notions vues) (la racine évite qu'un grand domaine étouffe les petits, comme l'algorithmique) ; le jour revient au domaine le plus en retard sur sa part, jamais deux jours de suite le même quand il y a le choix. Tous les domaines reviennent donc, l'analyse plus souvent.

**Micro : la séance du jour.** On assemble 2 à 4 étapes dans le budget de temps, dans cet ordre de priorité :

1. les **révisions arrivées à échéance** (répétition espacée), plafonnées à environ 40 % du temps ;
2. les **erreurs à retenter** dont la date est venue ;
3. la **nouveauté** prévue par la phase. Dans les chemins de mathématiques, elle suit l'ordre « **se tester d'abord** » : une ou deux questions courtes (QCM, vrai-faux) par notion (« Te tester », au plus ~35 % du temps), puis « Fiche si besoin » (la fiche ne s'ouvre que pour une notion manquée au test ou sans question ; elle montre l'essentiel, exemples, erreurs et oral restant repliés), puis **de vrais exercices** (démonstration, calcul, contre-exemple, annale) de difficulté 2 au moins, avec 25 minutes gardées pour eux. Le chemin « enseigner » garde la lecture de la fiche d'abord ;
4. une **activité de geste** (rédaction, oral) si la semaine en manque.

La séance garde **une seule notion principale**, pour que son titre reste lisible.

## 4.2 bis Chemins et séances numérotées

**Les chemins.** Un profil propose plusieurs chemins (`contenus/chemins/<profil>.yaml`, format dans `contenus/README.md`). En bac+5 : *Chemin général* (par défaut), *Écrit 1*, *Écrit 2*, *Oral 1 : la leçon*, *Oral 2 : l'entretien*. En bac+3, un seul chemin général. Chaque chemin est une suite d'étapes (celles du parcours, filtrées ou complétées), ses épreuves visées et, s'il y a lieu, un angle « enseigner » et des sujets officiels qui le ferment.

- **Une notion travaillée dans un chemin compte dans tous** : historique, mémoire (FSRS), progression et erreurs sont communs. Changer de chemin reprend là où il en était.
- **Bases du collège et du lycée** (`bases`) : réputées acquises, sans séance de découverte. Elles reviennent dans l'écrit 2 sous l'angle « Enseigner la notion », et en exercices quand une démonstration les mobilise.
- **Lycée utile au concours** (`rappels`) : un test, un « Rappel si besoin » de 5 minutes, puis des démonstrations et exercices de niveau concours.
- **À consulter** (`a_consulter`) : la rubrique « Le concours » (épreuves, attentes du jury, rédaction de la copie). Rien de cela n'occupe les séances quotidiennes, sauf la copie qui ferme l'écrit 1.
- **Écrit 1** : les mathématiques sans la didactique ni les activités propres à l'enseignement (analyse de productions, oral) ; il se termine par les exercices croisés puis par les **sujets officiels de l'écrit 1 en temps limité**, découpés en séances. Les chemins d'oral n'ont pas de question d'annale d'écrit ; une question d'annale n'apparaît que dans un chemin qui vise son épreuve.

**Séances numérotées, sans date.** Le plan est une suite `séance 1, 2, 3…` propre au chemin (`seance-<chemin>-<n>`). Le moteur rejoue les séances faites (leur contenu reste celui qu'elles avaient), puis projette les suivantes. Une séance n'est jamais « manquée » : si la candidate ne travaille pas, la prochaine attend.

- **Enchaîner** : après une séance, « Continuer : séance N+1 » propose la suivante le jour même. Les révisions déjà faites ce jour-là ne reviennent pas dans la séance enchaînée.
- **Calendrier = repère** : les jours de travail (jours, pauses, fériés) jusqu'aux écrits servent de repères. Le **rythme conseillé** est le nombre de séances par semaine qui permet de finir avant les écrits ; l'accueil dit l'avance ou le retard global, sans culpabiliser. La longueur du chemin est le minimum entre ce que le temps permet et ce que le chemin demande.
- **Anciennes séances datées** (`seance-AAAA-MM-JJ`) : elles appartiennent au chemin général et restent faites ; la numérotation les reprend dans l'ordre.

**Positionnement (mise en route).** Deux QCM de niveau concours (difficulté ≥ 2) par étape, sur les premières étapes du chemin principal (hors bases, hors didactique sauf chemin « enseigner »). Une étape dont les deux réponses sont justes est **validée** : elle ne revient qu'en révision (ses notions entrent dans la mémoire). Une réponse fausse n'est pas enregistrée.

**Niveau de départ.** Une notion jamais abordée commence à la difficulté 2 (niveau concours) ; la difficulté 1 reste pour la remédiation.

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

- **Séance non faite** : rien n'est perdu, elle reste la prochaine. Les révisions arrivées à échéance passent avant les nouveautés et la charge d'une séance reste plafonnée (1,3 fois le budget).
- **Absence de N jours** : 1 séance de reprise (rappels ciblés), puis une montée progressive (60 %, 80 %, 100 % du budget). Si le retard devient irréaliste, l'app dit quelles notions n'auront pas de séance à elles : chacune est alors **testée** dans une séance de son étape (ou à son bilan). Réussie, elle est validée ; manquée, sa fiche s'ouvre et elle revient en révision. Aucune notion du chemin n'est laissée de côté.
- **Difficulté** : après 2 échecs sur une notion, la prochaine étape propose dans l'ordre une autre explication, un exemple plus simple, puis le prérequis le plus faible du graphe.
- **Changement de profil** : l'historique est conservé et le plan futur recalculé.

## 4.7 Explicabilité

Chaque proposition porte une **raison courte**, produite par des règles (pas par l'IA) :

- « Vue il y a 6 jours : révision prévue. »
- « Erreur du 30 nov. : à retenter aujourd'hui. »
- « Prérequis de la notion qui t'a posé problème hier. »
