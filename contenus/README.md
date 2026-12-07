# Contenus

Source de la base de ressources livrée avec l'application. Un fichier = un élément, en Markdown avec un en-tête YAML (à la manière d'Obsidian) ou en YAML pur. Les fichiers sont intégrés à l'app à la compilation : elle fonctionne hors ligne.

La validité de tout le dossier est vérifiée par `app/src/lib/contenus/validite.test.ts` (`npm test` dans `app/`) : **aucun avertissement toléré**. Les fichiers commençant par `_` et les `README.md` sont ignorés.

| Dossier | Contenu | Format |
|---|---|---|
| `profils/<id>.yaml` | Un concours : dates, épreuves, périmètre, poids des domaines | YAML |
| `parcours/<idProfil>.yaml` | L'ordre des étapes du chemin pour ce profil | YAML |
| `chemins/<idProfil>.yaml` | Les chemins proposés (général, écrit 1…), les bases acquises, les rappels, la rubrique « Le concours » | YAML |
| `notions/<domaine>/<id>.md` | Une fiche par notion : le cœur du graphe | Markdown |
| `cartes/<domaine>/<notion>.md` | Les flashcards d'une notion | Markdown |
| `qcm/<domaine>/<id>.md` | Un QCM | Markdown |
| `exercices/<domaine>/<id>.md` | Un exercice (calcul, vrai/faux, contre-exemple, critique, démonstration…) | Markdown |
| `confusions/<domaine>.yaml` | Confusions classiques, étiquettes du carnet d'erreurs | YAML |
| `annales/`, `sujets-zero/`, `rapports-jury/`, `programme/` | Références vers les documents officiels (pas de copie) | Markdown |

Domaines : `analyse`, `algebre-lineaire`, `probabilites-statistiques`, `arithmetique-algebre`, `nombres-ensembles`, `geometrie`, `algorithmique`, `didactique`.

Gestes : `rappeler`, `verifier-hypotheses`, `appliquer`, `rediger-preuve`, `expliquer-oral`.

## Provenance (tous les fichiers Markdown)

```yaml
origine: lemme          # officiel | jury | lemme | ia | utilisateur
relecture: a-relire     # a-relire | relu  (contenu « lemme » : a-relire tant qu'un humain n'a pas relu)
relu_par: null          # nom de la personne, une fois relu
relu_le: null           # AAAA-MM-JJ
source: null            # pour officiel/jury : titre exact du document
session: null           # ex. 2024
page: null
url: null
licence: null
```

L'app affiche l'étiquette correspondante : « Document officiel », « Publié par le jury », « Corrigé pédagogique relu », « Rédigé pour Lemme · à relire ».

## Notion

```markdown
---
id: extremum-local                 # = nom du fichier
titre: Extremum local et point critique
domaine: analyse
programmes: [licence, lycee]       # licence | lycee | college | specifique-bac5
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[theoreme-de-rolle]]"]
voir_aussi: []
origine: lemme
relecture: a-relire
---

# Extremum local et point critique     ← facultatif, retiré à l'affichage

## Énoncé
… formules en $…$ ou $$…$$, liens vers d'autres notions en [[id]] ou [[id|texte]] …
```

Sections conseillées : Énoncé (ou Définition), Hypothèses à vérifier, Démonstration, Exemples et contre-exemples, Erreurs classiques, À l'oral (bac+5 : comment l'amener dans une leçon), Pour aller plus loin.

## Cartes (flashcards)

Un fichier par notion. Chaque `## recto {#ancre}` est une carte ; le texte qui suit est le verso. L'id de la carte est `<notion>--<ancre>` : **ne jamais changer une ancre existante** (l'historique de révision y est attaché).

```markdown
---
notions: [extremum-local]     # par défaut : le nom du fichier
origine: lemme
relecture: a-relire
---

## Énoncer la condition nécessaire d'extremum local {#cn}
Si $f$ est dérivable en un point $a$ **intérieur** à $I$ et admet un extremum local en $a$, alors $f'(a)=0$.

## La réciproque est-elle vraie ? {#reciproque}
Non : $x\mapsto x^3$ en $0$.
```

## QCM

```markdown
---
id: extremum-qcm-1
notions: [extremum-local]
geste: verifier-hypotheses     # défaut : rappeler
difficulte: 1                  # 1, 2 ou 3
duree: 2                       # minutes
confusions: [croissante-donc-pas-extremum]
origine: lemme
relecture: a-relire
---

## Question
…

## Choix
- [ ] Proposition fausse
  > Pourquoi c'est faux (affiché après la réponse).
- [x] Proposition juste
  > Pourquoi c'est juste.
```

Plusieurs bonnes réponses possibles (cases `[x]`).

## Notions utilisées et ordre du chemin (QCM et exercices)

`notions:` liste les notions que l'activité travaille ; **la première est sa notion principale**, celle qui la place dans le chemin. Le champ facultatif `utilise:` liste les notions dont l'activité **se sert** sans les travailler, quand ce n'est pas évident (une définition prise dans une autre fiche, un théorème appliqué en passant). Les bases du collège et du lycée n'ont pas à y figurer.

```yaml
notions: [negation-contraposee, logique-connecteurs]
utilise: [quantificateurs]
```

Règle vérifiée par `app/src/lib/contenus/ordre.test.ts`, pour chaque parcours : aucune notion de `notions` ou de `utilise` ne doit appartenir à une étape **postérieure** à celle de la notion principale. Les notions absentes du parcours sont ignorées. Si le test échoue, il liste chaque activité concernée ; on corrige en rattachant l'activité à une notion plus tardive, en complétant la fiche, ou en réécrivant l'énoncé. Une notion inconnue dans `utilise` est signalée par `validite.test.ts`.

## Exercice

```markdown
---
id: extremum-vf-1
type: vrai-faux        # calcul | vrai-faux | contre-exemple | critique | demonstration | annale-question | analyse-production | oral-lecon | oral-exercice | entretien
titre: Dérivée nulle et extremum
notions: [extremum-local]
geste: verifier-hypotheses     # défaut selon le type
difficulte: 2
duree: 15
profils: []                    # vide = tous les profils
confusions: []
reponse: faux                  # vrai-faux : vrai | faux ; calcul : résultat attendu en LaTeX
ligne_fautive: 3               # critique uniquement
origine: lemme
relecture: a-relire
---

## Énoncé
…

## Raisonnement          ← critique uniquement : liste numérotée, une ligne par étape
1. …
2. …

## Indices               ← du plus léger au plus fort
1. …
2. …

## Étape clé             ← l'endroit où l'on bute le plus souvent (« étape fragile »)
…

## Corrigé
…

## Barème                ← facultatif
…

## Questions du jury     ← oral-lecon, oral-exercice, entretien : liste numérotée, une question par élément
1. …

## Erreurs fréquentes    ← facultatif
…
```

## Profil, parcours, confusions (YAML)

Voir `profils/capes-ext-bac5-2027.yaml` et `parcours/capes-ext-bac5-2027.yaml`. Une notion ne figure que dans une seule étape d'un parcours.

Les chemins (`chemins/capes-ext-bac5-2027.yaml`) s'appuient sur le parcours :

```yaml
profil: capes-ext-bac5-2027
bases: [nombres-relatifs, …]          # acquises : pas de découverte (sauf chemins « enseigner »)
rappels: [suites-generalites, …]      # lycée utile au concours : rappel court, puis niveau concours
a_consulter: [rediger-copie, …]        # rubrique « Le concours »
chemins:
  - id: ecrit-1                        # pas d'id en forme de date
    titre: "Écrit 1 : l'épreuve disciplinaire"
    description: …
    epreuves: [ecrit-disciplinaire]
    etapes: parcours                   # toutes les étapes du parcours, ou une liste (ids ou étapes écrites sur place)
    sans_domaines: [didactique]        # facultatif
    ajouter: [{ id, titre, domaine, notions }]   # facultatif : étapes ajoutées à la fin
    angle: enseigner                   # facultatif
    annales: ecrit-disciplinaire       # facultatif : les sujets officiels de cette épreuve ferment le chemin
    par_defaut: true                   # un seul chemin par défaut
```

```yaml
# confusions/analyse.yaml
- id: croissante-donc-pas-extremum
  libelle: « Croissante, donc pas d'extremum »
  notions: [extremum-local]
  explication: Une fonction constante est croissante et atteint un extremum en tout point.
```

## Documents officiels

Programmes, sujets et rapports de jury : on **référence** (titre, session, page, URL) et on **résume avec nos mots** ; on ne recopie pas. Les PDF téléchargés restent en local dans `sources-officielles/`, ignoré par git. Voir [docs/05-contenus-et-droits.md](../docs/05-contenus-et-droits.md).
