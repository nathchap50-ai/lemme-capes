# Lemme — préparer le CAPES de mathématiques

> « J'ouvre l'application, je sais quoi travailler aujourd'hui et, si j'ai davantage de temps, je peux approfondir librement. »

Application de bureau en français pour préparer le CAPES externe de mathématiques (voie bac+3 et voie bac+5, CAFEP compris). Elle s'adresse d'abord à un proche qui veut réviser sérieusement, qui travaille volontiers sur papier et qui connaît peu les outils d'IA.

« Lemme » est un nom de travail : un lemme est le petit résultat intermédiaire qui mène au théorème, comme les séances quotidiennes qui mènent au concours.

**État du projet :** en construction. Le cahier des charges est rédigé, la direction de design est choisie (A + B, « le cahier, avec le chemin ») et l'application est en cours de développement dans [app/](app/). Le projet est **open source et non commercial**.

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

## Où trouver quoi

| Dossier / fichier | Contenu |
|---|---|
| [docs/01-vision.md](docs/01-vision.md) | Le besoin, le public, les principes du produit |
| [docs/02-concours-2027.md](docs/02-concours-2027.md) | Les deux concours (bac+3 et bac+5), leurs épreuves, et la façon de les gérer dans l'app |
| [docs/03-fonctionnalites.md](docs/03-fonctionnalites.md) | La spécification fonctionnelle, écran par écran |
| [docs/04-moteur-de-parcours.md](docs/04-moteur-de-parcours.md) | Planning, répétition espacée, réorganisation, mesure de la progression |
| [docs/05-contenus-et-droits.md](docs/05-contenus-et-droits.md) | La base de ressources, sa structure, la provenance et les droits de réutilisation |
| [docs/06-assistant-ia.md](docs/06-assistant-ia.md) | La connexion à un abonnement d'IA existant : ce que permettent OpenAI, Anthropic et Google, et l'exemple ShortCrew |
| [docs/07-architecture-technique.md](docs/07-architecture-technique.md) | La pile technique proposée et le modèle de données |
| [docs/08-design.md](docs/08-design.md) | Les pistes de design, la direction retenue (A + B) et les principes visuels |
| [docs/09-feuille-de-route.md](docs/09-feuille-de-route.md) | Les étapes (MVP → v1) et les questions ouvertes |
| [design/canevas/](design/canevas/) | Les fichiers source des maquettes |
| [design/archives/](design/archives/) | Les anciens aperçus |
| [contenus/](contenus/) | La base de ressources (notions, cartes, QCM, exercices), avec son format ([contenus/README.md](contenus/README.md)) |
| [app/](app/) | Le code de l'application (Tauri 2 + SvelteKit) |
| [CLAUDE.md](CLAUDE.md) | Les conventions de code, de design et de contenu |

## Licences

- Code : licence MIT ([LICENSE](LICENSE)).
- Contenus pédagogiques rédigés pour Lemme (`contenus/`) : [CC BY-NC-SA 4.0](contenus/LICENCE.md).
- Les documents officiels (programmes, sujets, rapports de jury) ne sont pas redistribués : l'app y renvoie avec leur source.
