# 2. Les concours : deux voies en 2027

*Point au 5 décembre 2026. À revérifier sur les textes officiels avant toute implémentation : voir « Sources » en bas de page.*

## Ce que « les deux concours » veut dire

Depuis la réforme, le CAPES externe de mathématiques existe **en deux versions qui coexistent pour la session 2027** :

| | **Voie bac+3 (fin de licence)** | **Voie bac+5 (master)** |
|---|---|---|
| Public | Dès la L3, titulaires d'une licence | M2 et titulaires d'un master |
| Avenir | **Pérenne** : c'est le concours de demain | **Transitoire** : 2027 est annoncée comme sa dernière session |
| Écrit 1 | 4 h, coef. 3 : exercices et problèmes (connaissances, raisonnement, démonstration, rédaction) | 5 h, coef. 2 : épreuve disciplinaire (un ou plusieurs problèmes) |
| Écrit 2 | 4 h, coef. 2 : documents à analyser, critiquer ou compléter, puis exercices | 5 h, coef. 2 : épreuve disciplinaire appliquée sur dossier (productions d'élèves, extraits de programmes, conception de séquence) |
| Oral 1 | 2 h 30 de préparation, 1 h d'épreuve (20 min d'exposé, 40 min d'échange), coef. 5 : exercice au choix entre deux, présentation de la notion mise en jeu | 2 h 30 de préparation, 1 h, coef. 5 : **leçon** (plan détaillé, développement choisi par le jury, entretien) |
| Oral 2 | Entretien de 35 min, coef. 3 : parcours et motivation, métier, valeurs de la République, mise en situation | Entretien de 35 min, coef. 3 : motivation (15 min), puis deux mises en situation professionnelle (20 min) |
| Programme | Écrits : tronc commun des licences de maths. Oral 1 : cycle terminal du lycée, maths expertes et programme des écrits | Collège, lycée général et technologique, plus un programme spécifique pour le premier écrit |
| Écrits 2027 | Mar. 16 mars, 9 h–13 h, et mer. 17 mars, 9 h–13 h | Mar. 16 mars, 9 h–14 h, et mer. 17 mars, 9 h–14 h |
| Éliminatoire | ≤ 5/20 à l'écrit, 0 à l'oral | ≤ 5/20 à l'écrit |

Autres points :

- **CAFEP** (enseignement privé sous contrat) : épreuves identiques au CAPES public, dans les deux voies. Côté app, une simple case à cocher suffit et ne change rien à la préparation.
- **Troisième concours** (au moins 5 ans d'expérience dans le privé, sans condition de diplôme) : un écrit de maths le 16 mars 2027 (9 h–13 h). Ses épreuves ont été modifiées par un arrêté de septembre 2026. À ajouter plus tard comme troisième « profil d'épreuves ».
- **Concours interne** : l'admissibilité semble reposer sur un dossier RAEP, ce qui n'est pas vérifié pour les maths. Hors périmètre de la v1.
- Les inscriptions à la session 2027 sont **closes** (2 décembre 2026 à midi). Le nombre de postes n'est pas encore publié.

## Recommandation : un socle commun et des profils d'épreuves

Les écrits des deux voies ont lieu **les mêmes jours, aux mêmes heures** : un candidat ne compose donc qu'à l'une des deux (déduction tirée du calendrier officiel, à confirmer). En revanche, **l'essentiel de la préparation est commun** : les notions, les flashcards, les démonstrations et le carnet d'erreurs.

L'application modélise donc :

1. **Un socle commun de notions** : un seul graphe de connaissances pour tous. Chaque notion indique à quel(s) programme(s) elle appartient (licence, lycée, collège, programme spécifique).
2. **Des profils d'épreuves**, un par concours (`capes-ext-bac3-2027`, `capes-ext-bac5-2027`, plus tard `capes-3e-2027`…). Chaque profil fixe :
   - la date des épreuves, qui sert de cible au planning ;
   - la liste des épreuves, avec durée, coefficient et format ;
   - le périmètre de programme, c'est-à-dire le filtre sur le graphe de notions ;
   - les activités propres au profil : « analyse de productions d'élèves » et « leçon » pour le bac+5, « exercice et notion » pour le bac+3 ;
   - la pondération du planning, guidée par les coefficients.
3. **Un profil actif à la fois, modifiable à tout moment.** Changer de concours conserve tout l'historique : seul le planning futur est recalculé.
4. **Une option « Je n'ai pas encore décidé ».** Le planning commence par le socle commun (analyse, algèbre, probabilités) et rappelle de trancher avant une date butoir (par défaut, fin janvier).

Ce découpage a deux avantages : la voie bac+5 pourra être retirée après 2027 sans rien casser, et chaque nouvelle session (2028…) se résumera à un fichier de profil et à un programme mis à jour.

Les épreuves étant regroupées sur deux jours, il n'est pas pertinent de préparer les deux voies « en parallèle » dans l'app. En revanche, un candidat bac+5 tire profit des activités de rédaction du bac+3, et inversement : le **mode Entraînement libre** donne accès à toutes les activités, quel que soit le profil.

## Sources

- Calendrier officiel de la session 2027 : https://www.devenirenseignant.gouv.fr/le-calendrier-des-concours-de-recrutement-d-enseignants-du-second-degre-de-la-session-2027-1562
- WikiPrépa, CAPES maths 2027 (non officiel, mis à jour le 10/11/2026) : https://wikiprepa.fr/capes-maths-2027/
- RoomSpace, CAPES maths bac+3 2027 (non officiel) : https://roomspace.pro/blog/concours/capes/capes-mathematiques-bac-3-2027
- Programme officiel (PDF) : https://www.devenirenseignant.gouv.fr/media/20635/download

**À vérifier sur les textes officiels :** le détail des épreuves bac+5 (une seule source non officielle), la liste exacte des chapitres du programme bac+3, les arrêtés (17 avril 2025 pour le bac+3, 25 janvier 2021 modifié pour le bac+5), le format de l'oral du troisième concours, les dates des oraux.
