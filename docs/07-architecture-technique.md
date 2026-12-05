# 7. Architecture technique (proposition)

Rien n'est figé : ces choix restent à confirmer au début du développement.

## 7.1 Pile proposée

| Besoin | Proposition | Pourquoi |
|---|---|---|
| Application de bureau (macOS, Windows) | **Tauri 2** (alternative : Electron) | Application légère, interface web, accès au système de fichiers et lancement d'outils locaux (CLI d'assistant) |
| Interface | **TypeScript + Svelte** ou **React** | Écosystème riche, maquettes déjà en HTML/CSS |
| Rendu des maths | **KaTeX** | Rapide, hors ligne |
| Saisie des maths (MathPalette) | **MathLive** (champ mathématique web libre), plus une recherche de symboles en français développée pour l'app | Pas de LaTeX à taper ; la recherche FR fait la différence |
| Données utilisateur | **SQLite** local | Fiable, un seul fichier, facile à sauvegarder |
| Contenus | **Markdown + YAML** (format Obsidian), empaquetés en paquets versionnés | Lisibles, éditables, versionnables avec git |
| Répétition espacée | **FSRS** (`ts-fsrs` ou `fsrs-rs`) | Algorithme moderne et documenté |
| Photos | Stockage local ; recadrage et redressement par OpenCV (WASM) ou les API natives | Hors ligne |
| Assistant | Couche d'adaptateurs (voir [06-assistant-ia.md](06-assistant-ia.md)) | Indépendance vis-à-vis des fournisseurs |

## 7.2 Modèle de données (première esquisse)

```
Profil            id, concours (bac3|bac5|indecis), cafep, session, date_ecrits
Disponibilite     jours[], minutes_par_jour, minutes_weekend, pauses[], dates_bloquees[]
Notion            id, titre, domaine, programmes[], prerequis[], ouvre_sur[]
Ressource         id, type (fiche|exercice|annale|rapport|doc_utilisateur), origine, source, session, page, url, licence, notions[]
Activite          id, type (qcm|flashcard|calcul|vrai_faux|contre_exemple|critique|demonstration|annale_q|oral…), notions[], geste, profils[]
Seance            id, date, etapes[], duree_prevue, duree_reelle, statut, raison
Tentative         id, activite, seance?, contexte, resultat, autonomie, inedit, delai_jours, confusions[], reponse (texte|photos[]), correction_origine
Photo             id, tentative, chemin_local, ordre, transcription?, precisions[]
Confusion         id, libelle, notions[], statut (active|depassee), tentatives[]
EtatMemoire       element_id, stabilite, difficulte, echeance (FSRS)
EnvoiAssistant    id, date, action, fournisseur, elements[]
```

## 7.3 Organisation du code (cible)

```
app/
  src-tauri/          # côté natif : fichiers, lancement des CLI, SQLite
  src/
    ecrans/           # aujourd-hui, seance, entrainement, sujets, oral, notions, erreurs, progression, reglages, mise-en-route
    composants/       # boutons, cartes, MathPalette, visionneuse de photos…
    moteur/           # planification, FSRS, progression (fonctions pures, testées)
    assistant/        # adaptateurs chatgpt/ (Sign in with ChatGPT), claude-connecteur/ (MCP), antigravity/ + interface commune
    contenus/         # chargement des paquets, index des liens
    donnees/          # accès SQLite
  tests/
contenus/             # source des paquets de contenu (voir contenus/README.md)
```

Le **moteur** ne contient que des fonctions pures, sans accès à l'interface, et il est couvert par des tests : c'est le cœur de la promesse « je sais quoi travailler aujourd'hui ».
