# 3. Spécification fonctionnelle

Les écrans suivent la barre latérale. Pour chaque écran : ce qu'il montre, ce qu'on peut y faire et ce qu'il alimente.

## 3.0 Mise en route (premier lancement)

Quatre étapes, chacune tient sur un écran et chaque réglage reste modifiable ensuite.

1. **Ton concours** : bac+3, bac+5 ou « pas encore décidé », plus une case CAFEP (voir [02-concours-2027.md](02-concours-2027.md)). La session est déduite du profil.
2. **Ton chemin** (bac+5) : chemin général (par défaut), écrit 1, écrit 2, oral 1 ou entretien. On peut en changer à tout moment depuis l'accueil.
3. **Ton temps** : le temps par semaine (2 h à 7 h), la durée d'une séance et la date de départ. Jours, pauses et fériés restent dans les réglages.
4. **Ton niveau** : un positionnement facultatif, deux QCM de niveau concours par étape du chemin. Une étape réussie est validée d'un coup ; une erreur ne compte pas.

À la fin, l'app affiche le chemin (nombre de séances, rythme conseillé pour finir avant les écrits) et propose la première séance.

## 3.1 Aujourd'hui (accueil = parcours)

- **Ton chemin** : le chemin principal, ses séances faites sur le total, le rythme conseillé (« environ 3 séances par semaine pour finir avant les écrits ») et l'avance ou le retard global. **Changer de chemin** liste les autres chemins avec leur avancement ; en changer reprend là où il en était.
- **La prochaine séance** : « Séance N sur T », un titre de notion, une durée et 2 à 4 étapes, avec une ligne qui explique **pourquoi** cette séance. Les séances ne sont pas datées : une séance non faite n'est jamais « manquée », elle attend.
- Une seule action principale, **Commencer** (ou **Reprendre**), et trois ajustements :
  - **Raccourcir** (15 min, 10 min) : l'app garde l'essentiel et reporte le reste. Le report est affiché.
  - **Changer de thème** : 2 ou 3 alternatives compatibles avec le planning.
  - **Alléger la semaine** : moins de séances, les révisions espacées passent avant les nouveautés.
- **« Un peu plus de temps ? »** : 3 suggestions au maximum (cartes arrivées à échéance, QCM sur un domaine faible, question en suspens).
- **La grille de régularité** : les jours travaillés, sans jugement sur les autres.
- **Compte à rebours** : le nombre de jours avant les écrits.
- **Le concours** (barre latérale) : épreuves écrites et orales, attentes du jury, rédaction de la copie, sources officielles. À consulter, hors des séances.

## 3.2 Séance

- Une barre d'étapes en haut, avec retour à l'accueil possible à tout moment (la progression est sauvegardée).
- Chaque étape correspond à une **activité** (§ 3.4).
- **Séance libre** : chaque étape de la barre se choisit d'un clic, « Précédent » et « Suivant » passent d'un élément à l'autre. Un élément déjà fait se revoit, avec la réponse donnée ; une nouvelle réponse est gardée en entraînement libre, sans compter dans la séance. Un élément terminé mène au prochain élément à faire ; la séance se termine quand tout est fait.
- **Se tester d'abord** (chemins de mathématiques) : la séance d'une notion commence par « Te tester » (QCM, vrai-faux). L'étape « Fiche si besoin » saute les fiches des notions réussies (« Réussi au test : … Pas besoin de relire ») et n'ouvre que celles des notions manquées. Viennent ensuite de vrais exercices de niveau concours.
- **La fiche en séance** montre l'essentiel (définition, énoncé, hypothèses, méthode) ; exemples, erreurs classiques, oral et démonstration sont repliés.
- **« Revoir la fiche »** sous la correction d'un QCM et dans la colonne d'aide d'un exercice ouvre la fiche de la notion par-dessus l'activité, sans quitter la séance (pour un vrai-faux, seulement après la réponse).
- La **fin de séance** affiche le temps passé, la part réussie seul, ce qui a changé (acquis, à revoir) et la date du prochain retour de la notion. Elle propose « Continuer : séance N+1 · X min » pour enchaîner le jour même (sans refaire les révisions déjà faites), ou de s'arrêter là.

## 3.3 Réorganisation automatique

| Situation | Réaction |
|---|---|
| Séance raccourcie | Le contenu non fait est reporté sur les séances suivantes, révisions en priorité |
| Jours sans travail | Rien n'est « manqué » : la prochaine séance attend, seul le rythme conseillé indique l'avance ou le retard |
| Semaine allégée | Les nouveautés sont décalées, la date cible reste la même et les phases se resserrent |
| Retour après une absence (> 3 jours) | Une **séance de reprise** courte (rappels des notions les plus anciennes) puis une montée en charge sur 3 à 5 jours, jamais un mur de retard |
| Difficulté de compréhension | Selon le cas : une autre explication, un exemple plus simple ou le **prérequis** (via le graphe de notions) avant de revenir |
| Écart persistant au planning | L'app propose une version réaliste : telles notions n'auront pas de séance à elles mais seront testées dans une séance de leur étape, et elle explique ce choix |

Le détail des règles se trouve dans [04-moteur-de-parcours.md](04-moteur-de-parcours.md).

## 3.4 Activités

| Activité | Geste visé | Saisie | Correction |
|---|---|---|---|
| Flashcard | Rappeler | Auto-évaluation (Oublié / Difficile / Bien / Facile) | Immédiate |
| QCM court ou long | Rappeler, appliquer | Clic | Automatique, avec explication par option |
| Calcul | Appliquer | Expression (MathPalette) | Vérification symbolique ou numérique |
| Vrai/faux à justifier | Vérifier les hypothèses | Choix plus justification (papier ou clavier) | Choix automatique, justification par l'assistant ou le corrigé |
| Contre-exemple à trouver | Vérifier les hypothèses | Expression ou texte | Vérification et commentaire |
| Raisonnement à critiquer | Vérifier, rédiger | Désigner la ligne fautive et expliquer | Automatique (ligne) et assistant (explication) |
| Démonstration à rédiger | Rédiger une preuve | Papier (photos) ou clavier | Assistant, avec corrigé relu et barème |
| Question d'annale | Selon la question | Papier ou clavier | Corrigé et rapport du jury |
| Exercice d'annale | Plusieurs gestes | Papier ou clavier | Idem |
| Sujet entier chronométré | Tous | Papier (photos à la fin) | Idem, avec bilan par question |

Activités propres à chaque profil :

- **bac+3** : écrit 2 sur documents (analyser, critiquer, compléter) ; oral « exercice et notion ».
- **bac+5** : analyse de productions d'élèves, conception de séquence ; oral « leçon ».

## 3.5 Entraînement libre

Un filtre par domaine, notion, type d'activité et durée, plus trois raccourcis permanents : **Cartes à revoir**, **QCM rapide (10 min)** et **Reprendre une question en suspens**. Tout ce qui est fait ici alimente la progression et peut décaler le planning, par exemple en avançant une révision déjà faite.

Une série de plusieurs activités est enregistrée à chaque pas (collection `series`) : « Reprendre plus tard » la range dans **Séries en cours**, d'où on la reprend à l'activité laissée, avec la réponse commencée. Les séries terminées forment l'**historique** (résultat de chaque activité) ; « Refaire celles qui ont résisté » relance une série avec les activités réussies avec aide ou pas encore. Les séries « question par question » d'un sujet officiel y figurent aussi.

## 3.6 Sujets du CAPES

- Une liste par session et par épreuve, avec la source affichée (sujet officiel, sujet zéro).
- Trois modes : **par question**, **par exercice** et **sujet entier chronométré** (minuteur, pause possible mais signalée).
- Chaque question est reliée aux notions qu'elle mobilise et aux extraits pertinents du rapport du jury.

## 3.7 Préparer l'oral

- **Tirage** : deux sujets proposés, un à choisir, comme le jour J.
- **Préparation** : minuteur (2 h 30 ou version courte), brouillon papier ou clavier.
- **Exposé** : enregistrement audio local facultatif, minuteur de 20 min, plan visible. L'enregistrement s'efface en quittant l'écran, sauf si l'on clique sur « Garder l'enregistrement » : il est alors écrit dans `oral/` et listé dans **Mes enregistrements** (bas de la page Oral), avec une mesure faite sur l'ordinateur, sans IA : durée, temps de parole, blancs de plus de 4 s.
- **Relances** : l'assistant joue le jury et pose 3 à 5 questions à partir du plan et du sujet (« Pose-moi une question de jury »).
- **Entretien sur le métier** : banque de questions (valeurs de la République, laïcité, situations de classe, motivation), réponse orale ou écrite, puis retour.
- Sans assistant : questions de la banque et grille d'auto-évaluation.

## 3.8 Cours et notions

- Une fiche par notion : énoncé, hypothèses, exemples, contre-exemples, erreurs classiques, et liens vers les prérequis et les notions qui en découlent.
- **Sources reliées**, chacune avec son origine, sa session et sa page.
- Vue liste (par défaut) et vue **carte** (graphe, piste D du design).
- **Mes documents** : import de PDF, d'images ou de notes. L'utilisateur peut relier un document à des notions (suggestion automatique possible).

## 3.9 Carnet d'erreurs

Chaque entrée conserve :

- la **réponse d'origine** (texte ou photo, avec le passage concerné) ;
- l'**explication** (avec son origine : jury, relu ou IA) ;
- la **confusion** identifiée, qui sert d'étiquette réutilisable (ex. « croissante ⇒ pas d'extremum ») ;
- un **exercice à retenter**, de préférence inédit, programmé à distance ;
- l'historique des tentatives.

Quand une confusion revient, l'app affiche les tentatives liées. Une confusion est considérée comme **dépassée** après deux réussites seules, espacées, sur des exercices inédits. Elle reviendra encore une fois plus tard, pour vérification.

## 3.10 Progression

- **Une matrice domaine × geste** (rappeler, vérifier les hypothèses, appliquer, rédiger une preuve, expliquer à l'oral) sur 4 niveaux : non abordé, abordé, réussi avec aide ou juste après le cours, réussi seul sur un exercice inédit à distance.
- **« À retravailler, et pourquoi »** : 3 à 5 priorités, chacune avec une raison observée et un lien direct vers l'action.
- La couverture du programme (notions abordées sur le total du profil) et les **confusions dépassées**.
- Aucune note globale unique ni pourcentage magique.

## 3.11 Saisie : papier et clavier

**Papier**

- Une ou plusieurs photos par question, prises par la webcam, par glisser-déposer ou par un téléphone via QR code en réseau local (piste à étudier).
- Recadrage et redressement automatiques, puis réordonnancement des pages.
- La correction **ancre** ses remarques sur une zone de la photo (repère numéroté).
- En cas d'ambiguïté de lecture, l'app demande : « Ligne 2, je lis *f′(x) = 3x²*. Est-ce bien ce que tu as écrit ? » La précision donnée est conservée.

**Clavier : MathPalette**

- Une recherche en français : « intégrale », « appartient », « somme de k = 1 à n », « valeur absolue », « norme ».
- Des modèles à compléter (fraction, intégrale, somme, limite, matrice 2×2 ou 3×3), avec passage de case en case par Tab.
- Insertion au curseur, au milieu d'un texte rédigé. Aucun LaTeX à connaître, même si le code reste visible pour qui le veut.

## 3.12 Aide et correction

- **Trois niveaux, à la demande** : petit indice, l'étape fragile (localisée dans la copie), le corrigé complet.
- **Des actions en un clic** (aucun prompt à écrire) : « Explique cette ligne », « Donne-moi un indice », « Montre-moi un exemple plus simple », « Pose-moi une question de jury », « Reprends le prérequis ».
- **Une démarche différente** du corrigé n'est pas pénalisée : l'assistant juge la validité du raisonnement.
- **Un étiquetage systématique** de l'origine : `Publié par le jury`, `Corrigé pédagogique relu`, `Commentaire de l'IA`, `Mon document`.

### Poser une question (conversation)

*Mis à jour le 7 décembre 2026, après le premier essai d'une candidate.*

- **Toujours visible** : « Poser une question » apparaît sur la fiche d'une notion, chaque exercice, le QCM (après validation), la carte retournée et chaque erreur du carnet, qu'un assistant soit connecté ou non. « Mes échanges » est toujours dans la barre latérale.
- **Un panneau qu'on agrandit en page** : la conversation s'ouvre à droite, sans quitter l'exercice ; un bouton l'agrandit en page pleine largeur (papier quadrillé, colonne de lecture centrée), un autre la réduit. Le fil est le même. « Reprendre » dans Mes échanges l'ouvre directement en page.
- **Réponse au fil de l'eau** : le texte s'écrit pendant qu'il arrive, avec un trait d'encre qui clignote au bout (immobile si les animations sont réduites). Une formule pas encore fermée attend d'être complète avant de s'afficher. La réponse complète, vérifiée, est seule enregistrée.
- **Clavier** : Entrée envoie, Maj+Entrée va à la ligne. Le défilement suit la réponse, sauf si l'on est remonté lire plus haut.
- **Relances** : les questions proposées par l'assistant deviennent des boutons sous la dernière réponse.
- **Sans assistant connecté** : le panneau explique en deux lignes les deux possibilités : connecter ChatGPT ou Claude dans les réglages, ou « Copier la question et ouvrir ChatGPT ». Ce bouton montre d'abord le texte qui sera copié (le contenu affiché et la question, comme pour la conversation intégrée), le copie, et ouvre https://chatgpt.com/ dans le navigateur (un compte gratuit suffit). Un champ « Coller la réponse » permet ensuite de garder la réponse dans le fil, étiquetée « Commentaire de l'IA · collée depuis ChatGPT ». Lemme n'agit jamais sur la page de ChatGPT. Le même bouton reste proposé, plus discret, quand un assistant est connecté, et quand il ne répond pas.
- **Pendant un exercice non rendu** : l'assistant guide sans donner la solution ; une réponse qui la donne cesse de s'afficher en direct et reste masquée (« L'afficher quand même »).

### Signaler un contenu

- Un lien discret « Signaler » (drapeau au trait) est posé à côté de l'étiquette d'origine de chaque exercice, QCM, carte et fiche de notion.
- Il ouvre une petite fenêtre : motif (« Pas en lien avec le cours », « Erreur dans l'énoncé ou le corrigé », « Trop facile », « Trop difficile », « Autre ») et commentaire libre. Le lien devient « Signalé ».
- Les signalements restent sur l'ordinateur (collection `signalements`). **Rien n'est envoyé.**
- **Mes signalements** (`/signalements`, dans la barre latérale dès qu'il y en a un) : la liste, la suppression, et l'export en Markdown ou en texte (avec l'identifiant et le fichier source de chaque contenu), que la candidate joint elle-même à un message pour l'auteur de Lemme.

## 3.13 Réglages

Concours et profil, jours et durée, pauses, assistant (connexion, état, données transmises), taille du texte, thème clair ou sombre.

**Mes données** :
- Tout est écrit au fur et à mesure dans la base locale.
- **Copies automatiques** : l'export JSON des données est écrit au lancement, toutes les 20 minutes et quand la fenêtre passe en arrière-plan, dans `sauvegardes/lemme-AAAA-MM-JJ.json` ; on garde les 7 derniers jours puis une copie par semaine sur 4 semaines. « Revenir à une copie… » les liste et les restaure.
- **Dossier hors de l'ordinateur** (iCloud Drive, OneDrive, Google Drive…) choisi par le candidat : mêmes copies dans `<dossier>/Lemme/`, plus les photos, documents et enregistrements (chaque fichier copié une fois).
- **Fichier de sauvegarde** `.lemme` (archive zip : `donnees.json`, `photos/`, `documents/`, `oral/`) ; la restauration accepte aussi les anciens `.json`.
- Sans dossier externe, un rappel discret (barre latérale) apparaît si aucune sauvegarde n'a été mise à l'abri depuis 14 jours.
- Les photos importées sont réduites à 2000 px de côté (JPEG) si elles sont plus grandes ; un format illisible par le moteur web (HEIC sous Windows) est copié tel quel.
