# Lemme — consignes pour les sessions de travail

Lemme est une application de bureau (Mac et Windows) pour préparer le **CAPES externe de mathématiques**, voies bac+5 et bac+3, session 2027. Elle est open source, non commerciale, en français.

Phrase guide : « J'ouvre l'application, je sais quoi travailler aujourd'hui et, si j'ai davantage de temps, je peux approfondir librement. »

L'utilisatrice travaille sur papier et connaît peu l'IA : simplicité d'abord, aucun jargon technique dans l'interface.

## Où trouver quoi

| Besoin | Fichier |
|---|---|
| Vision, public, principes | `docs/01-vision.md` |
| Les deux concours, profils d'épreuves | `docs/02-concours-2027.md` |
| Fonctionnalités écran par écran | `docs/03-fonctionnalites.md` |
| Moteur de parcours (phases, FSRS, progression, réorganisation) | `docs/04-moteur-de-parcours.md` |
| Contenus, provenance, droits | `docs/05-contenus-et-droits.md` et `contenus/README.md` |
| Assistant IA (abonnements, pas de clé d'API) | `docs/06-assistant-ia.md` |
| Architecture | `docs/07-architecture-technique.md` |
| Design validé (« le cahier, avec le chemin ») et animations | `docs/08-design.md` + maquettes `design/canevas/project/*.dc.html` |
| Feuille de route | `docs/09-feuille-de-route.md` |

## Pile technique

- **Tauri 2** (Rust) + **SvelteKit** en SPA (`adapter-static`, `ssr = false`) + **Svelte 5 (runes)** + **TypeScript strict**.
- Contenus : Markdown + YAML dans `contenus/` (racine du dépôt), intégrés à la compilation par `import.meta.glob`. Rendu : markdown-it + KaTeX + liens `[[id]]`.
- Données du candidat : SQLite via `@tauri-apps/plugin-sql` (table unique `documents`), localStorage dans le navigateur, mémoire dans les tests.
- Répétition espacée : `ts-fsrs`.
- Tests : Vitest (+ Testing Library pour les composants).

Commandes (dans `app/`) :

```bash
npm run dev          # interface seule dans le navigateur, http://localhost:1420
npm run tauri dev    # application de bureau
npm test             # tests
npm run check        # typage (svelte-check), doit rester à 0 erreur
npm run build        # build statique
```

Pour simuler une date : `http://localhost:1420/?jour=2027-01-10` (ou `localStorage['lemme:jour']`).

## Architecture du code (`app/src/lib/`)

| Dossier | Rôle | Règle |
|---|---|---|
| `types/` | Contrat partagé entre modules | **On ajoute, on ne renomme pas.** Tout changement de type existant se signale dans le message de commit. |
| `contenus/` | Lecture, validation, index et rendu des contenus | Ne lève jamais d'exception : remonte des `avertissements`. |
| `moteur/` | Fonctions **pures** : plan, séance du jour, FSRS, progression, ajustements | Pas d'accès aux données ni à l'interface. Entrée unique : `EntreeMoteur`. |
| `donnees/` | `Depot` : collections JSON (SQLite / localStorage / mémoire) | Rien ne quitte l'ordinateur. |
| `etat/app.svelte.ts` | État global (runes) : relie dépôt, moteur et écrans | Les écrans lisent `app.*` et appellent ses méthodes ; jamais le dépôt directement. |
| `ui/` | Composants partagés (Bouton, Panneau, Icone, PointChemin, Contenu, EtiquetteOrigine…) | Réutiliser avant de créer. |
| `ui/accueil/`, `activites/`, `assistant/` | Composants propres à un domaine | |
| `outils/` | Dates (`Jour` = `AAAA-MM-JJ`, lundi = 0), ids, accès système | |
| `styles/` | `tokens.css` (toutes les couleurs, tailles, durées) et `base.css` | **Aucune couleur en dur dans les composants** : toujours `var(--…)`. |

Routes : `src/routes/(hub)/…` = écrans avec barre latérale ; `src/routes/seance/[id]` et `src/routes/mise-en-route` = plein écran.

## Règles de design (non négociables)

- Direction validée : **papier quadrillé, serif Newsreader pour les titres, Source Sans 3 pour le texte, encre marine, rouge de correction**. S'appuyer sur les maquettes `design/canevas/project/Cahier*.dc.html` et `Chemin*.dc.html`.
- Vocabulaire du chemin : fait = disque d'encre avec coche ; aujourd'hui = anneau épais à centre rouge ; à venir = petit cercle crayon creux, liaison en pointillés ; bilan = carré.
- **Pas d'emoji, pas de tampon, pas de confettis, pas de dégradés « tech », pas de mascotte.** Icônes au trait (`ui/Icone.svelte`).
- L'app ne doit **pas avoir l'air faite par une IA** : textes sobres, précis, tutoiement chaleureux, pas de superlatifs ni d'exclamations en série.
- Animations retenues : (1) tracé vivant du chemin à l'ouverture, une fois par jour ; (4) fin de séance animée ; (2) route en 3D sur la feuille dans l'onglet « Mon chemin ». Toujours respecter `prefers-reduced-motion` et le réglage « Réduire les animations » (`data-animations='reduites'`).
- Cibles cliquables ≥ 44 px, contraste AA, navigation au clavier.
- Chaque contenu affiché porte son **étiquette d'origine** (`EtiquetteOrigine`) : document officiel, jury, rédigé pour Lemme (relu ou « à relire »), IA, document personnel.

## Règles de contenu

- Format des fichiers : `contenus/README.md`. Le test `src/lib/contenus/validite.test.ts` doit passer : **zéro avertissement**.
- Tout contenu rédigé pour l'app porte `origine: lemme` et `relecture: a-relire` tant qu'un humain ne l'a pas relu.
- Exactitude mathématique avant tout : hypothèses complètes, contre-exemples vérifiés, notations du programme.
- Ne jamais recopier un document officiel dans le dépôt public (droits non vérifiés) : citer la source (titre, session, page, URL). Les PDF officiels restent dans `sources-officielles/` (ignoré par git).

## Façon de travailler

- Français partout : code (identifiants), commentaires, textes d'interface, commits.
- Petites fonctions pures testées pour toute logique (moteur, analyse de contenus, dates).
- Avant de terminer : `npm test` et `npm run check` sans erreur.
- Commits clairs, en français, à l'impératif (« Ajoute le lecteur de QCM »).
- Une session ne modifie pas les fichiers d'une autre session sans nécessité ; si un type partagé doit évoluer, l'ajouter (champ optionnel) plutôt que le changer.
