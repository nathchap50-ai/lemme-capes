# Lemme — préparer le CAPES de mathématiques

> « J'ouvre l'application, je sais quoi travailler aujourd'hui et, si j'ai davantage de temps, je peux approfondir librement. »

Application de bureau en français pour préparer le CAPES externe de mathématiques (voie bac+3 et voie bac+5, CAFEP compris). Elle s'adresse d'abord à un proche qui veut réviser sérieusement, qui travaille volontiers sur papier et qui connaît peu les outils d'IA.

« Lemme » est un nom de travail : un lemme est le petit résultat intermédiaire qui mène au théorème, comme les séances quotidiennes qui mènent au concours.

**État du projet :** en construction. Le cahier des charges est rédigé, la direction de design est choisie (A + B, « le cahier, avec le chemin ») et l'application est en cours de développement dans [app/](app/). Le projet est **open source et non commercial**.

## Télécharger

La dernière version, pour Windows et Mac, est toujours sur **[capes.lepixelai.fr](https://capes.lepixelai.fr/#lemme)**. Pour mettre à jour, on installe la nouvelle version par-dessus l'ancienne : les données sont conservées. Installation pas à pas : [GUIDE.md](GUIDE.md).

## Lancer l'application (développeurs)

Prérequis : [Node.js](https://nodejs.org) 20+ et [Rust](https://rustup.rs) (pour l'application de bureau).

```bash
cd app
npm install
npm run tauri dev   # application de bureau
npm run dev         # ou : interface seule dans le navigateur (http://localhost:1420)
npm test            # tests
```

Les installateurs Mac et Windows sont produits par GitHub Actions ([.github/workflows](.github/workflows/)).

**Publier une version validée** : écrire `notes-de-version/vX.Y.Z.md` (ce qui change, pour la candidate, et comment installer), commiter, puis

```bash
cd app
npm run publier -- X.Y.Z      # numéro de version partout, tests, typage, commit et étiquette
git push origin main vX.Y.Z   # la construction publie la version si les installateurs sont prêts
```

Puis, dans le dépôt du site (`capes-maths-site`) : `npm run publier-lemme -- X.Y.Z` et `git push`, pour que la version soit proposée sur capes.lepixelai.fr.

## Assistant IA

Lemme fonctionne **entièrement sans assistant** : parcours, fiches, corrigés relus, flashcards, QCM, carnet d'erreurs et progression ne dépendent d'aucune IA.

Si l'on a déjà un abonnement ChatGPT ou Claude, on peut le relier dans **Réglages › Assistant**, sans clé d'API ni facturation en plus. Dans une séance, des actions s'ajoutent alors aux trois niveaux d'aide : « Donne-moi un indice » (jamais la solution), « Trouve l'étape fragile », « Corrige ma copie », « Explique cette ligne », « Un exemple plus simple », « Pose-moi une question de jury », « Simule l'entretien », « Lis ma photo ». Lemme construit lui-même la demande (énoncé, copie, corrigé, barème) ; on ne rédige jamais de prompt.

Garde-fous : rien ne part sans un clic ; avant le premier envoi et avant chaque photo, la liste exacte de ce qui part s'affiche ; un plafond quotidien est réglable ; un journal local recense chaque envoi ; toute réponse porte l'étiquette « Commentaire de l'IA ». Hors ligne, une demande peut être gardée et part au retour de la connexion. Détails : [docs/06-assistant-ia.md](docs/06-assistant-ia.md).

### ChatGPT

Lemme utilise le programme officiel **« Sign in with ChatGPT »** d'OpenAI, prévu pour les applications open source et locales ([documentation](https://developers.openai.com/siwc/token-sharing-open-source)). Le bouton « Continuer avec ChatGPT » ouvre le navigateur sur la page de connexion d'OpenAI ; Lemme ne voit jamais le mot de passe. Les jetons sont gardés dans un fichier protégé (droits `0600`) du dossier de données de l'app, jamais écrits dans un journal. Les formules d'abonnement éligibles sont fixées par OpenAI (programme en préversion).

### Claude : à lire avant d'activer

Pour Claude, Lemme fait travailler **Claude Code**, l'outil officiel d'Anthropic, installé sur l'ordinateur et connecté par l'utilisateur à son propre abonnement (Pro ou Max). **Ce n'est pas un usage prévu par les conditions d'Anthropic** : Anthropic n'autorise pas, sauf accord, les applications tierces à s'appuyer sur les abonnements de leurs utilisateurs ([conditions](https://code.claude.com/docs/en/legal-and-compliance)). Cette connexion peut donc cesser de fonctionner, ou être restreinte, à tout moment. C'est un choix fait en connaissance de cause, et l'app demande une activation explicite (case à cocher).

Pour limiter le risque, Lemme :
- ne lit, ne copie et ne stocke **aucun identifiant Claude** : la connexion se fait dans Claude Code lui-même ;
- n'installe rien en silence et ne modifie pas Claude Code ;
- n'envoie qu'une demande par action de l'utilisateur, avec un plafond quotidien ;
- lance Claude Code sans terminal ni accès réseau pour l'outil, avec la seule lecture des photos de la copie, dans un dossier temporaire.

Une voie conforme (un connecteur Lemme pour l'application Claude, par MCP) est décrite dans [docs/06](docs/06-assistant-ia.md) pour le cas où cette connexion devrait être retirée.

## Où trouver quoi

| Dossier / fichier | Contenu |
|---|---|
| [docs/01-vision.md](docs/01-vision.md) | Le besoin, le public, les principes du produit |
| [docs/02-concours-2027.md](docs/02-concours-2027.md) | Les deux concours (bac+3 et bac+5), leurs épreuves, et la façon de les gérer dans l'app |
| [docs/03-fonctionnalites.md](docs/03-fonctionnalites.md) | La spécification fonctionnelle, écran par écran |
| [docs/04-moteur-de-parcours.md](docs/04-moteur-de-parcours.md) | Planning, répétition espacée, réorganisation, mesure de la progression |
| [docs/05-contenus-et-droits.md](docs/05-contenus-et-droits.md) | La base de ressources, sa structure, la provenance et les droits de réutilisation |
| [docs/06-assistant-ia.md](docs/06-assistant-ia.md) | L'assistant IA : ce que permettent OpenAI, Anthropic et Google, ce qui est implémenté, les garde-fous |
| [docs/07-architecture-technique.md](docs/07-architecture-technique.md) | La pile technique proposée et le modèle de données |
| [docs/08-design.md](docs/08-design.md) | Les pistes de design, la direction retenue (A + B) et les principes visuels |
| [docs/09-feuille-de-route.md](docs/09-feuille-de-route.md) | Les étapes (MVP → v1) et les questions ouvertes |
| [design/canevas/](design/canevas/) | Les fichiers source des maquettes |
| [design/archives/](design/archives/) | Les anciens aperçus |
| [contenus/](contenus/) | La base de ressources (notions, cartes, QCM, exercices), avec son format ([contenus/README.md](contenus/README.md)) |
| [app/](app/) | Le code de l'application (Tauri 2 + SvelteKit) |
| [GUIDE.md](GUIDE.md) | Le guide d'utilisation, pour la candidate |
| [CLAUDE.md](CLAUDE.md) | Les conventions de code, de design et de contenu |

## Licences

- Code : licence MIT ([LICENSE](LICENSE)).
- Contenus pédagogiques rédigés pour Lemme (`contenus/`) : [CC BY-NC-SA 4.0](contenus/LICENCE.md).
- Les documents officiels (programmes, sujets, rapports de jury) ne sont pas redistribués : l'app y renvoie avec leur source.
