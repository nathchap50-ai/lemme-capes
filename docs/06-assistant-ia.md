# 6. Assistant IA

*Mis à jour le 5 décembre 2026, après lecture de la documentation officielle des fournisseurs et du fonctionnement de ShortCrew. Ce document n'est pas un avis juridique : à revérifier au moment de développer.*

## 6.1 Objectif

Le candidat obtient de l'aide **sans saisir de clé API, sans gérer de facturation et sans écrire de prompt**, en réutilisant un abonnement qu'il possède déjà. Il clique sur une action (« Explique cette ligne », « Donne-moi un indice », « Pose-moi une question de jury ») et l'app construit la requête complète : énoncé, copie, corrigé relu, barème, consignes.

L'application reste **pleinement utilisable sans assistant** : parcours, contenus, corrigés relus, flashcards, QCM, carnet d'erreurs et progression ne dépendent pas de lui.

Contexte : le projet est **open source et non commercial** dans un premier temps.

## 6.2 Ce que fait ShortCrew (l'exemple étudié)

[ShortCrew](https://shortcrew.fr/) est une app de bureau française (Mac et PC) qui crée des vidéos courtes. Elle est vendue en paiement unique, sans abonnement propre, et s'appuie sur l'abonnement IA de l'utilisateur. D'après ses pages publiques :

- **Premier lancement** : un assistant installe ce qu'il faut, puis ouvre la page où l'on connecte son compte Claude ou ChatGPT.
- **Côté Claude** : l'app « fait travailler Claude Code sur ton ordinateur, avec ton abonnement Claude » (Pro ou Max). Elle pilote donc l'outil Claude Code installé en local.
- **Côté ChatGPT** : elle passe par l'abonnement ChatGPT. Le mécanisme n'est pas détaillé, et l'app s'arrête avant de consommer des crédits payants.
- **Option « Brancher »** dans l'app Claude de bureau, avec une fenêtre d'installation dédiée. Selon toute vraisemblance, il s'agit d'un connecteur MCP.
- **Aucune clé API** n'est demandée, et le traitement est annoncé comme local (« tout se fabrique chez toi »).

**Ce qu'on reprend :** l'expérience utilisateur, à savoir l'assistant de premier lancement, un bouton « Connecter mon compte », une page « Connexions » qui montre l'état de chaque fournisseur, et zéro clé.

**Le point délicat :** le pilotage de Claude Code avec l'abonnement de l'utilisateur va à l'encontre des conditions d'Anthropic (§ 6.3). ShortCrew prend ce risque, et Lemme aussi, par décision du 5 décembre 2026, avec les garde-fous du § 6.4.

## 6.3 Ce que chaque fournisseur autorise

### OpenAI (ChatGPT) : **voie officielle prévue pour notre cas**

OpenAI documente un programme **« Sign in with ChatGPT », avec une option « ChatGPT plan usage » destinée explicitement aux apps open source et hébergées localement**. Une app payante ou hébergée à distance doit en revanche remplir un formulaire d'intérêt.

- **Connexion :** OAuth avec PKCE depuis l'app. L'enregistrement est dynamique (`client_id=dynamic_agent_client` plus un nom d'app), sans secret ni clé partenaire. Le retour se fait sur `http://127.0.0.1:1455/auth/callback`.
- **Autorisation :** il faut vérifier que le scope `chatgpt.tokens.use.direct` est accordé. Un simple jeton d'identité ne suffit pas.
- **Appels :** l'API Responses directement, ou via `codex app-server` lancé par l'app avec le jeton de l'utilisateur, sans connexion Codex séparée.
- **Images :** acceptées si le modèle choisi les prend en charge, ce qui permet de lire les photos de copie.
- **Limites :** il s'agit d'une préversion (« Preview »). Certains paramètres sont refusés et les outils hébergés ne sont pas disponibles. **Les formules éligibles (Plus, Pro…) ne sont pas encore confirmées.**
- **Règles open source :** jetons stockés en fichier protégé (droits `0600`), jamais commités ni écrits dans les journaux, un identifiant client par installation.

Source : https://developers.openai.com/siwc/token-sharing-open-source

### Anthropic (Claude) : **connexion à l'abonnement interdite aux apps tierces**

- Anthropic n'autorise pas, sauf accord préalable, les développeurs tiers à proposer la connexion claude.ai ou les limites d'abonnement dans leurs produits, y compris ceux construits sur l'Agent SDK.
- Les développeurs ne peuvent pas **faire transiter des requêtes par les abonnements Free, Pro, Max ou Ultra** de leurs utilisateurs, ni collecter ou intermédier leurs identifiants et jetons de session.
- **Aucune exception pour l'open source ou le non-commercial** n'est mentionnée. La seule voie documentée pour un tiers est la clé API (ou un fournisseur cloud). Pour toute autre demande, il faut contacter Anthropic.
- Une phrase précise que rien n'empêche un utilisateur de se connecter **au binaire Claude Code non modifié** avec son propre abonnement, mais elle vise les plateformes qui hébergent Claude Code. Elle ne couvre pas clairement une app qui piloterait ce binaire en coulisses.

Sources : https://code.claude.com/docs/en/legal-and-compliance et https://code.claude.com/docs/en/agent-sdk/overview

**Voie conforme pour les utilisateurs de Claude : Lemme devient un connecteur de l'app Claude.** L'app expose un petit serveur MCP local (question en cours, photos de la copie, corrigé relu, enregistrement du retour). L'utilisateur l'ajoute à l'app Claude de bureau et y clique sur des actions préparées par Lemme. C'est alors lui qui utilise Claude, dans l'app officielle, avec son abonnement : c'est l'usage normal d'un connecteur. En contrepartie, l'aide s'affiche dans Claude et non dans Lemme, et le retour est réimporté dans Lemme par l'outil d'enregistrement.

### Google (Gemini / Antigravity) : **piste prometteuse, à valider**

- Gemini CLI est remplacé par **Antigravity CLI** (`agy`), d'après le site de Gemini CLI. La date et les comptes concernés restent à confirmer.
- `agy -p "…"` fonctionne **sans interface** (sortie texte ou JSON) et réutilise les identifiants Google mis en cache après une première connexion interactive.
- **Toutes les formules, y compris la gratuite, donnent accès au CLI**, avec un quota hebdomadaire pour le gratuit. Cela offrirait une option sans abonnement payant.
- **Aucune règle sur les apps tierces** n'a été trouvée, mais les conditions d'utilisation n'ont pas encore été lues. Il faut aussi tester l'envoi d'images et lire la documentation ACP/SDK d'Antigravity.

Sources : https://antigravity.google/docs/cli/headless et https://antigravity.google/docs/plans

## 6.4 Stratégie retenue

*Décision du 5 décembre 2026.*

| Ordre | Connexion | Expérience | Statut |
|---|---|---|---|
| 1 | **ChatGPT, via « Sign in with ChatGPT »** | Bouton « Connecter ChatGPT », réponses dans Lemme, photos lues | Voie officielle prévue pour les apps open source locales ; formules éligibles à confirmer |
| 2 | **Claude, via Claude Code piloté en local (modèle ShortCrew)** | Bouton « Connecter Claude » : l'assistant installe Claude Code, l'utilisateur se connecte, puis tout se passe dans Lemme | **Risque accepté** : non conforme aux conditions d'Anthropic (§ 6.3) |
| 3 | **Google, via Antigravity CLI** | Intégrée, après une connexion Google faite une fois | À étudier : conditions d'utilisation, envoi d'images |
| — | Connecteur Lemme pour l'app Claude (MCP) | « Ouvrir dans Claude » | Repli conforme, si l'option 2 doit être retirée |
| — | Clé API (tout fournisseur) | Réglage avancé, caché | Repli pour les utilisateurs techniques |

### Claude : comment limiter le risque

L'utilisateur du projet a choisi de reprendre le fonctionnement de ShortCrew pour Claude en connaissance de cause. Pour réduire l'exposition, on applique les règles suivantes :

- **Ne jamais toucher aux identifiants.** Lemme installe le binaire officiel de Claude Code sans le modifier, et c'est Claude Code qui gère sa propre connexion (sa commande de connexion, son stockage de jetons). Lemme ne lit, ne copie et ne stocke aucun jeton Claude. C'est le point que les conditions visent le plus explicitement (« collect, store, or intermediate »).
- **Activation explicite.** Lemme affiche un écran qui explique que cette connexion n'est pas un usage prévu par Anthropic et peut cesser de fonctionner ; l'utilisateur doit cocher pour activer.
- **Usage modéré.** Pas de traitement en masse, une requête par action de l'utilisateur, et un plafond quotidien réglable. Les conditions supposent un « usage ordinaire et individuel ».
- **Sortie de secours.** Le connecteur MCP pour l'app Claude reste développé en parallèle, pour basculer sans perdre la fonction si Anthropic change ses règles ou les fait appliquer.
- **Le README** du projet open source mentionne clairement ce point.
- **Option** : écrire à Anthropic pour demander un accord, ce qui supprimerait le risque.

## 6.5 Les actions, et ce que l'app envoie

| Action | Contexte envoyé | Réponse attendue |
|---|---|---|
| Donne-moi un indice | énoncé, copie, corrigé relu | 1 à 2 phrases, sans la solution |
| Trouve l'étape fragile | énoncé, copie, corrigé, barème | Passage désigné (ligne ou zone de photo) et explication |
| Corrige ma copie | énoncé, copie, corrigé, barème, rapport du jury | Verdict, remarques ancrées, acceptation d'une autre démarche valide |
| Explique cette ligne | ligne sélectionnée et son contexte | Explication courte |
| Exemple plus simple | notion, erreur | Un exemple guidé |
| Pose-moi une question de jury | sujet, plan ou exposé | 1 question de relance |
| Entretien métier | thème | Question, puis retour sur la réponse |
| Lire ma photo | image | Transcription, avec signalement des passages ambigus |

## 6.6 Données et confidentialité

- Les photos et copies sont **stockées localement**.
- **Rien n'est envoyé sans une action explicite**. Avant le premier envoi, un écran explique ce qui part, vers quel fournisseur, et comment l'éviter.
- Par défaut, l'app demande toujours avant d'envoyer une photo. On peut désactiver cette confirmation.
- Un journal consultable recense les envois (date, action, fournisseur, éléments transmis).
- Les jetons de connexion sont stockés dans le trousseau du système ou dans un fichier protégé, et jamais écrits dans les journaux.

## 6.7 Indisponibilité

Quand l'assistant ne répond pas (hors ligne, quota atteint, non connecté), l'interface l'indique sobrement et propose les alternatives sans IA : corrigé relu, rapport du jury, auto-évaluation avec grille. La demande peut être **mise en attente** et traitée au retour de la connexion.

## 6.8 Ce qui est implémenté (6 décembre 2026)

### Organisation du code

| Couche | Fichiers | Rôle |
|---|---|---|
| Actions et requêtes | `app/src/lib/assistant/prompts.ts` | Catalogue des actions du § 6.5, choix des pièces envoyées par action, consignes de membre du jury, format JSON attendu |
| Lecture des réponses | `app/src/lib/assistant/analyse.ts` | Extraction défensive du JSON, champs vérifiés et bornés ; un indice qui annonce le verdict, la ligne fautive ou le résultat attendu est écarté |
| Garde-fous | `app/src/lib/assistant/garde-fous.ts` | Confirmation (premier envoi vers un fournisseur, chaque photo sauf réglage contraire), plafond quotidien, journal `envois`, file d'attente `assistant-attente` |
| Service | `app/src/lib/assistant/service.svelte.ts`, `etat.svelte.ts` | Relie actions, garde-fous et fournisseur ; une demande à la fois ; relance de la file au retour du réseau |
| Natif | `app/src-tauri/src/assistant/` (`chatgpt.rs`, `claude.rs`, `commun.rs`) | Connexions et acheminement ; aucun jeton ne remonte à l'interface |
| Écrans | `ConnexionsAssistant.svelte` (Réglages), `ActionsAssistant.svelte`, `ConfirmationEnvoi.svelte`, `ReponseAssistant.svelte`, `VerificationLecture.svelte`, `PanneauDemander.svelte` (conversation) | Voir docs/03 et la maquette `CheminSeance` |
| Conversation | `conversation.ts` (ce qui part), `flux.ts` (affichage au fil de l'eau), `copier.ts` (copie vers ChatGPT), `simulation.ts` (essai dans le navigateur) | Voir plus bas |

Rien n'est envoyé automatiquement : l'ancien appel de fin d'exercice (`corrigerCopie`) ne part plus vers un fournisseur ; c'est le candidat qui clique sur « Corrige ma copie ».

### ChatGPT : écarts avec la première lecture (§ 6.3)

La documentation officielle a été relue le 6 décembre 2026 (pages *Sign in*, *Models and inference*, *Token reference*, *Errors and recovery*, *Preview limitations*, *UI/UX guidelines*). L'implémentation la suit ; points nouveaux par rapport au § 6.3 :

- **Paramètres d'autorisation** : en plus de `client_id=dynamic_agent_client`, la première connexion envoie `agent_name_hint=Lemme` et `ext_agent_host_id` (un `urn:uuid:` tiré une fois par installation, gardé dans le fichier de connexion), `resource=https://api.openai.com/v1`, `nonce`, `state`, PKCE S256. Scopes : `openid profile email offline_access resource.invoke chatgpt.tokens.use.direct`. Vérifié le 6 décembre : OpenAI accepte cette requête (redirection vers sa page de connexion), et refuse un identifiant client inconnu.
- **Identifiant client délivré** : le retour fournit un `client_id` `oaiapp_…`, gardé avec le compte et réutilisé pour l'échange du code, le rafraîchissement, la révocation et les reconnexions (avec `id_token_hint` et `login_hint`, jamais après une déconnexion).
- **Port** : `127.0.0.1:1455` ; s'il est pris (par Codex, par exemple), un port libre, ce que la documentation autorise (« seul le port peut changer »).
- **Jeton d'identité** : `iss`, `aud`, `exp` et `nonce` sont vérifiés. La signature ne l'est pas : le jeton arrive directement de l'URL de jeton d'OpenAI sur une connexion TLS ouverte par Lemme, ce qu'autorise OpenID Connect Core § 3.1.3.7 (6). À revoir si l'on ajoute une bibliothèque JWT.
- **Scope d'usage absent** : la connexion est gardée mais l'assistant reste inactif ; « Accorder l'autorisation » relance OAuth avec `prompt=consent` (et non `force_reconsent`, pas encore déployé).
- **Appels** : `POST /v1/responses` avec `store: false` et `stream: true` (obligatoires), consignes dans `instructions`, aucun des champs refusés en préversion (`temperature`, `max_output_tokens`, `metadata`…). Seul `response.completed` vaut succès. Le format JSON est demandé dans les consignes et lu défensivement, sans `text.format` (non documenté pour ce programme).
- **Modèles** : catalogue du compte (`GET /v1/models`, entrées `visibility: list`) ; le premier est pris par défaut, modifiable dans les réglages.
- **Photos** : envoyées en `input_image` avec une URL `data:` (format standard de l'API Responses ; la documentation du programme dit seulement que les images sont acceptées si le modèle les lit). HEIC refusé avec un message clair.
- **Erreurs** : `subscription_sharing_usage_limit_exceeded` → quota (lien « Gérer l'utilisation » vers https://chatgpt.com/settings/usage), `…_user_not_eligible` → abonnement non éligible, `…_unavailable` → indisponibilité passagère, refus de rafraîchissement (`invalid_grant`, `refresh_token_reused`…) → jetons effacés et reconnexion demandée.
- **Déconnexion** : révocation du jeton de rafraîchissement (`/api/accounts/oauth/revoke`, trois essais) ; si elle n'est pas confirmée, l'interface le dit et renvoie aux réglages de ChatGPT.
- **Présentation** : bouton « Continuer avec ChatGPT », message d'accueil affiché une fois (« Tu utilises ton abonnement ChatGPT »), lien « Gérer l'utilisation », d'après les consignes d'interface d'OpenAI (traduites).

### Claude Code : invocation retenue

`claude -p --output-format json --tools Read|"" --disallowedTools "mcp__*" --permission-mode dontAsk --strict-mcp-config --mcp-config '{"mcpServers":{}}' --disable-slash-commands --no-session-persistence --system-prompt-file <consignes> --max-turns <n> --json-schema <schéma>`, le message sur l'entrée standard, dans un dossier temporaire qui ne contient que les photos (copiées) et les consignes, effacé ensuite. `ANTHROPIC_API_KEY` et `ANTHROPIC_AUTH_TOKEN` sont retirés de l'environnement pour que la demande passe par l'abonnement et non par une clé. `--bare` n'est **pas** utilisé : il ignore la connexion par abonnement. Délai : 3 minutes.

- Détection : `~/.local/bin/claude` (installation native), PATH, `~/.claude/local/claude`, Homebrew, npm, puis le PATH du shell de connexion ; sous Windows `%USERPROFILE%\.local\bin\claude.exe`, npm, WinGet. Version par `claude --version`, état par `claude auth status` (seule la méthode de connexion est lue).
- Connexion : « Ouvrir Claude Code pour me connecter » ouvre un terminal qui lance `claude` ; la connexion se fait dans Claude Code.
- Si Claude Code est trop ancien pour ces options, l'interface demande `claude update`.

### À vérifier avec un vrai compte

Personne n'a encore terminé une connexion réelle : les tests couvrent tout jusqu'à l'ouverture du navigateur, et l'envoi avec des fournisseurs simulés. À la première connexion réelle, vérifier : le `client_id` rendu au retour, le scope accordé, le catalogue de modèles, la lecture d'une photo, et, pour Claude, la forme exacte de la sortie JSON de la version installée. Depuis le 7 décembre, vérifier aussi l'affichage au fil de l'eau : que les morceaux arrivent bien par paquets pour ChatGPT, et, pour Claude Code, la forme des lignes `stream_event` (texte ou `input_json_delta` avec `--json-schema`) et de la ligne `result` finale. Le format `stream-json` a été lu dans l'aide de la version 2.1.335 et la documentation, pas encore observé sur une vraie réponse.

### Panneau « Demander » : conversation suivie (6 décembre 2026, revu le 7)

Un bouton « Poser une question » (fiche de notion, exercice, QCM après validation, carte retournée, erreur du carnet) ouvre un panneau latéral : une conversation sur ce que le candidat regarde. **Depuis le 7 décembre, il est toujours visible** : la première candidate ne trouvait pas comment poser une question, le bouton n'apparaissant qu'avec un assistant choisi. Sans assistant, le panneau explique comment en connecter un et propose la copie vers ChatGPT (ci-dessous).

- **Qui garde le fil** : Lemme, dans la collection `conversations` (`Conversation` : objet, messages, pièces acceptées). Les fournisseurs restent sans mémoire (`store: false`, `--no-session-persistence`) : chaque message renvoie le contexte et la suite de l'échange. Le natif n'a pas changé : l'échange est mis en forme dans le message.
- **Ce qui part** (`assistant/conversation.ts`) : le contenu de l'objet (fiche ; énoncé, et corrigé seulement si l'activité est rendue ; explication d'une erreur du carnet), les 10 derniers messages en entier et les questions plus anciennes en bref, la question. **Réponse en cours** et **historique** (résultats récents, erreurs actives sur la notion) : seulement si le candidat coche la case, décision du 6 décembre 2026.
- **Confirmation** : au premier envoi vers un fournisseur (comme les actions), puis seulement quand de nouvelles pièces s'ajoutent au fil (motif `conversation`).
- **Pendant un exercice non rendu** : consigne de guider sans donner la solution ; une réponse que le filtre des indices juge trop révélatrice est masquée (« L'afficher quand même »).
- **Réponse** : JSON `{texte, relances}` ; le texte s'affiche avec le rendu des contenus (KaTeX), étiqueté « Commentaire de l'IA » ; les relances deviennent des boutons. Chaque message compte dans le plafond quotidien et le journal.
- **Mes échanges** (`/echanges`) : toutes les conversations, recherche, reprise, suppression.
- Pas encore fait : garder une réponse dans ses notes, en faire une carte, générer un exercice de plus ; une question hors ligne n'est pas mise en file d'attente (elle reste dans le champ).

### Réponse au fil de l'eau (7 décembre 2026)

Le panneau s'agrandit en page (même fil) ; la réponse s'affiche pendant qu'elle arrive (docs/03 § 3.12).

- **Natif** : nouvelle commande `assistant_envoyer_flux(demande, morceaux)` ; `morceaux` est un canal Tauri (`Channel<String>`) qui reçoit chaque morceau de texte. `assistant_envoyer` reste pour les actions (indice, correction…), qui s'affichent d'un bloc.
  - **ChatGPT** : la réponse (déjà en `stream: true`) est lue paquet par paquet (`reqwest::Response::chunk`) ; `LecteurFlux` ne traite que les lignes complètes (un caractère accentué peut être coupé entre deux paquets) et renvoie les `response.output_text.delta`. Le flux complet est ensuite lu par `lire_flux`, comme avant : seul `response.completed` vaut succès.
  - **Claude Code** : `--output-format stream-json --verbose --include-partial-messages` (options présentes dans la version 2.1.335, vérifié avec `claude --help`). Chaque ligne de la sortie est lue dès qu'elle est écrite ; `morceau_de_ligne` garde les `stream_event` / `content_block_delta` de type `text_delta` (texte) ou `input_json_delta` (objet en cours quand `--json-schema` impose la forme). Le résultat final est lu sur la dernière ligne `type: result` (`lire_resultat_flux`), avec la même lecture défensive qu'avant (`structured_output`, sinon `result`) ; à défaut, repli sur la lecture d'un seul bloc. Si la version installée refuse ces options, le message existant demande `claude update`.
- **Interface** (`assistant/flux.ts`) : le brut reçu est un objet JSON en cours d'écriture ; `texteEnCours` en extrait la valeur de `texte`, même incomplète (échappements coupés attendus), ou le texte libre si le modèle n'a pas suivi le format ; `texteAffichable` retient une formule `$…` pas encore fermée. Le texte provisoire n'est jamais enregistré : la réponse complète passe par `analyserReponse` comme avant.
- **Garde-fous inchangés** : confirmation (premier envoi, nouvelles pièces), plafond quotidien, journal (une entrée par message, à la fin), une demande à la fois, rien sans clic. Pendant un exercice non rendu, le filtre des indices est appliqué au texte provisoire : s'il se déclenche, l'affichage en direct s'arrête et la réponse arrive masquée.
- **Essai dans le navigateur** : `npm run dev`, puis `http://localhost:1420/?assistant=simule` (et choisir ChatGPT dans les réglages) branche un fournisseur simulé (`assistant/simulation.ts`) qui répond par morceaux ; « erreur simulée » dans une question simule une limite atteinte. Jamais actif dans l'app de bureau ni dans un build (`import.meta.env.DEV`) ; `?assistant=reel` le retire.

### « Copier la question et ouvrir ChatGPT » (7 décembre 2026)

**Décision du 7 décembre 2026** : on ne pilote pas l'interface web d'un service (ChatGPT gratuit dans un navigateur) : ce serait contraire à leurs conditions et fragile. À la place :

- `assistant/copier.ts` construit le texte avec **les mêmes pièces que la conversation intégrée** (`construireRequeteConversation` : contenu de l'objet, pièces cochées, échanges précédents, question), précédé d'une consigne lisible par un humain (pas de format JSON ; pendant un exercice non rendu, la demande de ne pas donner la solution).
- Le panneau montre le texte, le copie dans le presse-papiers, puis ouvre https://chatgpt.com/ dans le navigateur par défaut (fonctionne avec un compte gratuit). C'est la candidate qui colle et envoie.
- « Coller la réponse » garde la réponse dans le fil (`MessageConversation.collee`), étiquetée « Commentaire de l'IA » ; les formules `\( … \)` et `\[ … \]` de ChatGPT sont converties en `$…$` et `$$…$$`. Rien n'est noté au journal des envois : Lemme n'a rien envoyé.
- Proposé en premier sans assistant connecté, plus discrètement avec un assistant, et dans le message d'erreur quand l'assistant ne répond pas.

### Signalements (7 décembre 2026)

Le bouton « Signaler » (exercice, QCM, carte, fiche) n'utilise pas l'assistant : motif et commentaire sont gardés dans la collection `signalements` ; la liste s'exporte en Markdown ou en texte (`lib/signalements/`). Rien n'est envoyé automatiquement. Voir docs/03 § 3.12.

## 6.9 Connecteur Lemme pour l'application Claude (MCP) : conception

*Non implémenté. C'est la voie conforme si la connexion Claude Code doit être retirée (§ 6.4).*

**Principe** : Lemme lance, à la demande, un petit serveur MCP local (transport stdio, exécutable `lemme-mcp` livré avec l'app). L'utilisateur l'ajoute une fois à l'application Claude de bureau (fichier d'extension `.mcpb` fourni par Lemme, ou réglage « Connecteurs »). C'est lui qui utilise Claude, dans l'app officielle, avec son abonnement : usage normal d'un connecteur.

**Ressources et outils exposés** (lecture seule sauf le dernier) :

| Nom | Type | Contenu |
|---|---|---|
| `lemme://question-en-cours` | ressource | Énoncé, type, notions, barème de l'activité ouverte dans Lemme |
| `lemme://copie` | ressource | Réponse au clavier et transcription validée |
| `lemme://photos/{n}` | ressource (image) | Photos de la copie en cours, sur confirmation dans Lemme |
| `lemme://corrige` | ressource | Corrigé relu (seulement après « J'ai terminé » dans Lemme) |
| `preparer_demande` | outil | Renvoie la requête complète d'une action du § 6.5 (mêmes constructeurs que `prompts.ts`) |
| `enregistrer_retour` | outil | Enregistre la réponse de Claude dans Lemme (validée par `analyse.ts`), étiquetée `ia` |

**Échange entre l'app et le serveur** : un fichier `assistant/mcp-session.json` (0600) écrit par Lemme quand l'utilisateur clique sur « Ouvrir dans Claude » (activité, éléments autorisés), lu par le serveur ; les retours sont déposés dans `assistant/mcp-retours/` et importés par Lemme, avec une entrée au journal `envois`. Le serveur n'a aucun accès réseau.

**Parcours** : dans le panneau de correction, « Ouvrir dans Claude » écrit la session, copie dans le presse-papiers une phrase prête (« Utilise Lemme : donne-moi un indice sur la question en cours »), puis ouvre l'application Claude. La réponse arrive dans Lemme quand Claude appelle `enregistrer_retour`.
