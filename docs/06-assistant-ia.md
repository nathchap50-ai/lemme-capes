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
