# 5. Contenus et droits

## 5.1 Ce qu'on embarque dès le premier jour

| Type | Origine | Statut |
|---|---|---|
| Programme officiel du concours (par session) | Ministère (devenirenseignant.gouv.fr) | Document public |
| Programmes du lycée et du collège | Ministère (eduscol, BO) | Document public |
| Sujets d'annales et sujets zéro | Ministère / jury | Document public |
| Rapports de jury | Jury | Document public |
| Fiches de cours | Rédigées pour l'app | Relues avant publication |
| Exercices corrigés | Rédigés pour l'app, ou sous licence libre | Relus |
| Flashcards | Générées depuis les fiches | Relues |
| Banque de questions d'entretien | Rédigée pour l'app | Relue |

## 5.2 Droits de réutilisation : règles de prudence

- **Documents publics de l'administration** (programmes, sujets, rapports) : leur réutilisation relève en principe du droit des informations publiques, souvent sous **Licence Ouverte (Etalab)**. Il faut **vérifier les mentions légales de chaque site source** et citer la source et la date.
- **Corrigés de tiers** (associations, enseignants, éditeurs, sites de prépa) : ils sont protégés par le droit d'auteur. On ne les reproduit pas sans accord ou licence explicite. On peut seulement **pointer** vers eux par un lien.
- **Contenus produits par l'IA** : jamais présentés comme relus tant qu'un humain ne les a pas validés.
- **Contenus ajoutés par l'utilisateur** : ils restent privés, sur sa machine. Aucun partage.

## 5.3 Provenance : obligatoire sur chaque élément

Tout contenu porte un en-tête de métadonnées. Voir le format dans [contenus/README.md](../contenus/README.md).

```yaml
origine: jury | officiel | relu | ia | utilisateur
source: "Rapport du jury CAPES externe mathématiques"
session: 2025
page: 18
url: https://…
licence: "Licence Ouverte 2.0"
relu_par: "…"        # si origine = relu
relu_le: 2026-12-01
```

L'interface traduit `origine` en étiquette : **Publié par le jury**, **Document officiel**, **Corrigé pédagogique relu**, **Commentaire de l'IA**, **Mon document**.

## 5.4 Mises à jour de la base

- La base est distribuée sous forme de **paquets de contenu versionnés**, téléchargés à la demande et utilisables hors ligne.
- Chaque nouvelle publication officielle (sujets de la session, rapport, nouveau programme) donne lieu à un paquet.
- L'app indique les nouveautés (« Rapport du jury 2026 disponible ») sans jamais écraser les notes de l'utilisateur.

## 5.5 Graphe de notions (inspiré d'Obsidian)

- Une notion correspond à un fichier Markdown, et les liens `[[autre-notion]]` sont typés dans les métadonnées (`prerequis`, `ouvre_sur`, `voir_aussi`).
- Les exercices, questions d'annales, extraits de rapports et documents utilisateurs déclarent les notions qu'ils mobilisent, et l'app calcule les rétroliens.
- Le candidat **n'a pas à construire le graphe** : il en profite à travers « Sources reliées », les prérequis proposés et la vue carte.
