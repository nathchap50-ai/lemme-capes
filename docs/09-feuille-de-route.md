# 9. Feuille de route

## Étape 0 : conception (en cours)

- [x] Cahier des charges ([01](01-vision.md) à [07](07-architecture-technique.md))
- [x] Quatre pistes de design ([08](08-design.md))
- [x] Choisir la piste : **A + B, le cahier avec le chemin** (5 déc. 2026)
- [ ] Faire valider la version mixte par l'utilisateur final (le proche)
- [ ] Vérifier les textes officiels 2027 (épreuves bac+5, programme bac+3)
- [x] Première lecture des conditions des fournisseurs d'IA (voir [06](06-assistant-ia.md))
- [ ] Confirmer les formules ChatGPT éligibles à « Sign in with ChatGPT », et lire les conditions d'Antigravity

## Étape 1 : MVP « je sais quoi travailler aujourd'hui » (sans IA)

- Mise en route (concours, jours, pauses)
- Planning et séance du jour, avec raccourcir, changer et alléger
- Flashcards (FSRS), QCM, vrai/faux, contre-exemples
- Un domaine complet de contenus relus (analyse) et le programme officiel
- Photo de copie jointe à une question, avec auto-correction guidée par le corrigé relu
- Carnet d'erreurs, version simple
- Progression : matrice domaine × geste

**Critère de réussite :** le proche l'utilise 3 semaines de suite et sait chaque jour quoi faire.

## Étape 2 : l'assistant

- Adaptateur 1 : **Sign in with ChatGPT** (voie officielle pour les apps open source locales)
- Adaptateur 2 : **Claude Code piloté en local** (modèle ShortCrew, risque accepté), avec le **connecteur MCP** en solution de repli
- Adaptateur 3, à étudier : **Antigravity CLI** (compte Google, y compris gratuit)
- Assistant de premier lancement et page « Connexions », inspirés de ShortCrew
- Indice, étape fragile, correction de copie avec ancrage sur la photo
- Lecture des photos avec demandes de précision
- Journal des envois et réglages de confidentialité

## Étape 3 : concours complet

- Annales par question, par exercice et en sujet chronométré
- Préparation de l'oral : tirage, exposé, relances, entretien métier
- Profils bac+3 et bac+5 complets, activités propres à chaque voie
- MathPalette
- Tous les domaines du programme

## Étape 4 : ouverture

- Import de documents personnels et liaison aux notions
- Vue carte des notions
- Paquets de contenu mis à jour à chaque publication officielle
- Profils des sessions suivantes (2028) et éventuellement du troisième concours

## Questions ouvertes

1. ~~Quelle piste de design ?~~ Réglé : A + B.
2. Quelles formules ChatGPT donnent droit à l'usage par une app tierce ? (Claude : risque accepté le 5 déc. ; demander un accord à Anthropic reste possible.)
3. Qui relit les contenus pédagogiques, et à quel rythme ?
4. Faut-il une version mobile pour la prise de photo (QR code vers le téléphone) ?
5. Le nom « Lemme » convient-il ?
6. ~~Bac+3 ou bac+5 ?~~ Réglé : **bac+5** en priorité (5 déc. 2026).
7. ~~Systèmes ?~~ Réglé : **Mac et Windows** dès la v1. Windows sera construit par intégration continue (GitHub Actions), ce qui demandera un dépôt GitHub.
8. ~~Tauri ou Electron ?~~ Réglé : **Tauri 2** (installation de Rust sur la machine de développement).
