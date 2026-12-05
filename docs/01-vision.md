# 1. Vision

## La phrase qui guide tout

> « J'ouvre l'application, je sais quoi travailler aujourd'hui et, si j'ai davantage de temps, je peux approfondir librement. »

Chaque écran se juge à cette aune. Si l'utilisateur hésite sur ce qu'il doit faire en ouvrant l'app, l'écran a échoué.

## Pour qui

- **Utilisateur principal :** un proche qui prépare le CAPES de mathématiques. Il veut réviser sérieusement, travaille volontiers **sur papier** et connaît **peu les outils d'IA**.
- **Conséquences :**
  - Aucun prérequis technique : ni LaTeX, ni clé API, ni prompt à rédiger.
  - Le papier est un mode de travail à part entière : on photographie sa feuille et la correction renvoie au passage concerné.
  - L'IA aide, mais l'application reste utile sans elle : parcours, contenus et historique fonctionnent hors ligne.

## Les sept piliers

1. **Un parcours jusqu'au concours.** Le candidat règle sa voie, sa session, ses jours et son temps de travail. L'application répartit le programme jusqu'aux épreuves, fait revenir les notions à intervalles espacés et se réorganise quand la vie s'en mêle (manque de temps, absence, difficulté).
2. **Un hub où circuler librement.** Le parcours sert d'accueil. Une barre latérale mène à l'entraînement libre, aux sujets du CAPES, à l'oral, aux cours et notions, au carnet d'erreurs et à la progression. Le travail libre nourrit le suivi.
3. **Des activités calquées sur les gestes du concours.** QCM, flashcards, calcul, vrai/faux à justifier, contre-exemples, raisonnements à critiquer, démonstrations à rédiger. Annales par question, par exercice ou en sujet entier chronométré. Oral : tirage, exposé, relances, entretien sur le métier.
4. **Papier ou clavier, au choix.** Photos de copie annotées par passage. Au clavier, **MathPalette** : chercher un symbole en français, compléter une formule, l'insérer sans connaître le LaTeX.
5. **Une correction qui fait reprendre le raisonnement.** Trois niveaux d'aide : petit indice, première étape fragile, corrigé complet. Une démarche différente du corrigé peut être juste. L'origine de chaque élément est affichée : jury, corrigé pédagogique relu ou commentaire de l'IA.
6. **Une progression compréhensible.** Pour chaque domaine : rappeler, vérifier les hypothèses, appliquer, rédiger une preuve, expliquer à l'oral. Une réussite seule, sur un exercice inédit, plusieurs jours après, compte davantage qu'un QCM réussi juste après la lecture du cours.
7. **Des ressources prêtes dès le premier jour.** Programme, annales, sujets zéro, rapports de jury, fiches et exercices corrigés, reliés entre eux comme dans Obsidian, avec leur origine, leur session et leur page. Le candidat peut ajouter ses propres cours et TD.

## Principes de conception

- **Une décision par écran.** L'accueil propose une seule action principale : « Commencer ».
- **Motiver sans infantiliser.** On reprend l'élan de Duolingo (un chemin visible, une série de jours, une fin de séance gratifiante), sans mascotte, sans points à collectionner et sans culpabilisation. Une semaine allégée compte comme tenue.
- **Être honnête sur la provenance.** Ce qui vient du jury, ce qui a été relu et ce que l'IA a produit sont distingués visuellement partout.
- **Garder la maîtrise des données.** Les photos et les copies restent sur l'ordinateur. Rien n'est envoyé à un assistant sans une action explicite du candidat.
- **Avoir l'air d'un outil professionnel.** Typographie soignée, palette retenue, aucun effet « généré par IA » (dégradés violets, étincelles, emojis).
