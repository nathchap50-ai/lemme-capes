# Relecture : algèbre linéaire, arithmétique et algèbre

Relecture des domaines `algebre-lineaire` et `arithmetique-algebre` (fiches, cartes, QCM, exercices, confusions), menée le 7 décembre 2026 après le premier test d'une candidate bac+5. Relecture faite par IA : tout reste `origine: lemme`, `relecture: a-relire` jusqu'à une relecture humaine.

## Critères

Ordre de référence : « chemin écrit 1 », les étapes de `contenus/parcours/capes-ext-bac5-2027.yaml` sans les étapes de didactique (l'ordre est le même dans le parcours bac+3 pour ces deux domaines).

1. **Ordre** : une activité n'utilise que sa fiche, des notions antérieures du chemin, ou des bases du collège et du lycée. Une notion antérieure utilisée de façon non évidente est déclarée dans `utilise:`. Une dépendance à une notion postérieure est corrigée.
2. **Exactitude** : hypothèses complètes, corrigé juste, contre-exemples vérifiés, cohérence `reponse` / `ligne_fautive` / cases `[x]` / corrigé.
3. **Niveau** : candidat bac+5 ; pas de calcul de collège déguisé ; `difficulte` cohérente.
4. **Titre** fidèle au contenu.

Corrections, par ordre de préférence : changer `notions:` (rattacher à la bonne notion) ; compléter la fiche ; réécrire l'énoncé ou le corrigé. Aucun fichier, `id` ni ancre de carte renommé.

## Décompte

- **Relu** : 408 activités (QCM et exercices), 68 fiches, 68 fichiers de cartes (402 cartes), les 2 fichiers de confusions.
- **Corrigé** : 98 activités (36 QCM, 62 exercices), 30 fiches, 25 fichiers de cartes. Aucun fichier, `id` ni ancre renommé ; 3 activités déclarent un `utilise:`.
- **Par type** (120 lignes ci-dessous, une ligne pouvant cumuler plusieurs types) : **O** ordre 112, **E** exactitude 8, **N** niveau 5, **T** titre 3.

**Problèmes les plus fréquents.**

1. Notions utilisées avant d'être vues, de loin le premier problème. En tête : $\mathbb{K}[X]$ et $\mathbb{K}_n[X]$ avant l'étape « Polynômes » (remplacés par $\mathcal{P}_n$, fonctions polynomiales de degré au plus $n$). Viennent ensuite le rang, le noyau, le déterminant, la trace, les valeurs propres et $\chi_A$ dans les étapes d'algèbre linéaire qui les précèdent. Puis $\mathbb{Z}/n\mathbb{Z}$, les groupes et Gauss avant leurs étapes, et d'Alembert-Gauss avant sa notion.
2. Peu d'erreurs mathématiques. Une seule erreur de calcul (`changement-de-base-critique-1`, produit intermédiaire faux). Une `reponse` incohérente avec l'énoncé (`polynomes-endomorphisme-calcul-2`). Une formulation trompeuse (`decomposition-elements-simples-critique-1`). Les autres lignes **E** sont des définitions manquantes (trace, $F + G$, $E_{ij}$) ou des justifications incomplètes.
3. Niveau : quelques questions de collège ou de seconde, relevées ou réécrites.

**Cas ouverts** (non tranchés ici, ou relevant du parcours, qui n'a pas été modifié).

- `nombres-premiers` : la fiche démontre le lemme d'Euclide par le lemme de Gauss, vu deux étapes plus loin. On pourrait le démontrer sans Gauss.
- Chemin bac+5 : `trace` et `polynomes-endomorphisme` (Cayley-Hamilton) n'y figurent pas. La trace est désormais définie dans `matrices-equivalentes-semblables`. La méthode « polynôme annulateur » de `puissances-matrices` renvoie à une notion absente du chemin : ajouter ces deux notions à l'étape « Réduction » du parcours bac+5 serait plus propre.
- Chemin bac+3 : `matrices-symetriques-reelles` (étape « Espaces euclidiens ») précède `isometries-vectorielles`, où sont vues les matrices orthogonales. La fiche les redéfinit, ce qui suffit. On pourrait aussi déplacer la notion après l'étape « Isométries ».
- Confusions inutilisées (déjà avant la relecture) : `generatrice-libre-confondues`, `colonnes-pour-resoudre` (algèbre linéaire), `polynome-egal-fonction` (arithmétique et algèbre). Elles peuvent servir à de futures activités ou être retirées.
- Plusieurs activités sont rattachées à une notion postérieure, placée en premier dans `notions:`. Elles ne seront donc proposées qu'à cette étape. C'est voulu, mais à vérifier quand le moteur choisira les activités d'une séance.

## Détail par notion

Abréviations des types : **O** ordre (notion postérieure ou non déclarée), **E** exactitude, **N** niveau, **T** titre.

### Étape « Équations, divisibilité, nombres premiers »

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| equations-inequations | `qcm/…/equations-inequations-qcm-3.md` | N | Équivalences de collège ($2x - 1 < 5$, $-3x \leq 6$). | Remplacées par des pièges de niveau lycée/licence : $x^2 \leq 4$, $\lvert x - 1\rvert < 2$, $1/x < 1/2$. |
| equations-inequations | `exercices/…/equations-inequations-calcul-2.md` | N | Modélisation de seconde (aire d'un rectangle). | Conservé (leçon 25, modélisation), `difficulte: 1` cohérente. |
| trinome-second-degre | `exercices/…/trinome-second-degre-calcul-2.md` | N | $x^2 + mx + 1 > 0$ : application directe de $\Delta < 0$. | Énoncé réécrit : $mx^2 + (m-1)x + m - 1 > 0$, avec cas $m = 0$ et condition $m > 0$ (réponse $]1, +\infty[$), `difficulte: 2`, titre ajusté. |
| divisibilite-division-euclidienne | `exercices/…/divisibilite-division-euclidienne-demo-1.md` | O | La question 3 invoque le lemme de Gauss (étape « PGCD, Bézout, Gauss », postérieure). | Corrigé réécrit : $3 \mid 2k$ et $3 \mid 3k$ donnent $3 \mid k$ ; Gauss cité en renvoi. |
| criteres-divisibilite | fiche | O | Notation $\equiv$ et preuves « par les congruences » (étape « Congruences », bien postérieure). | Fiche complétée : définition de la notation $a \equiv b \pmod m$ par $m \mid a - b$, preuves par $x - y \mid x^k - y^k$, paragraphe « combiner deux critères » (avec preuve à la main sur $4 \times 9$). |
| criteres-divisibilite | `exercices/…/criteres-divisibilite-demo-1.md` | O, N | `notions: [criteres-divisibilite, congruences]` : congruences postérieures ; preuve en une ligne par congruences. | `congruences` retiré ; énoncé en deux questions sans théorie des congruences ($11 \mid 10^k - (-1)^k$), `difficulte: 2`. |
| criteres-divisibilite | `qcm/…/criteres-divisibilite-qcm-3.md`, `exercices/…/criteres-divisibilite-calcul-1.md` | O | « Premiers entre eux, donc le produit divise » : c'est Gauss, postérieur. | Justification élémentaire ajoutée dans l'explication et le corrigé. |
| nombres-premiers | `exercices/…/nombres-premiers-demo-1.md` | O | Conclusion par le lemme de Gauss et le PGCD. | Conclusion élémentaire ($3 \mid 8k$ et $3 \mid 9k$), Gauss en renvoi. |
| nombres-premiers | `exercices/…/nombres-premiers-demo-2.md` | O | Utilise la décomposition en facteurs premiers (notion suivante) et la compatibilité des congruences (postérieure). | Rattaché à `decomposition-facteurs-premiers` (puis `nombres-premiers`), `utilise: [criteres-divisibilite]` pour la notation ; calcul $(4u+1)(4v+1)$ explicite. |
| nombres-premiers | fiche | O | Le lemme d'Euclide est démontré par le lemme de Gauss (postérieur). | Laissé : c'est un renvoi ; aucune activité de l'étape ne s'en sert. **Ouvert** : on pourrait démontrer Euclide ici sans Gauss (par descente sur $p \mid ab$), à arbitrer. |
| decomposition-facteurs-premiers | `qcm/…/decomposition-facteurs-premiers-qcm-2.md` | O | `notions` contient `pgcd-ppcm` (étape postérieure). | `pgcd-ppcm` retiré ; la formule par les valuations est dans la fiche, le PGCD est connu du collège. |

### Étape « Systèmes linéaires et calcul matriciel »

Problème dominant : les fiches et activités de cette étape, placée **avant** les espaces vectoriels, s'appuyaient sur le noyau, le rang, la dimension, le déterminant et la somme directe.

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| systemes-lineaires | fiche, cartes `#structure`, `#homogene`, `#cramer`, `#compatibilite`, `#inconnues` | O | Noyau, sous-espace, dimension $p - \operatorname{rg}A$, $\operatorname{rg}(A\mid B)$, $A^{-1}$. | Énoncé réécrit avec les outils de l'étape (stabilité par combinaison linéaire, colonnes, pivot) ; rang et noyau déplacés dans « Pour aller plus loin ». Versos des cartes réécrits (ancres inchangées). |
| systemes-lineaires | `qcm/…/systemes-lineaires-qcm-2.md` | O | Justifications par $\operatorname{Ker}A$, $\operatorname{rg}A$ et l'inversibilité. | Rattaché à `pivot-de-gauss` (puis `systemes-lineaires`) ; explications par le nombre de pivots. |
| systemes-lineaires | `exercices/…/systemes-lineaires-calcul-1.md`, `…-vf-1.md` | O | Remarques finales par rang et noyau. | Reformulées (droite dirigée par $(-5,3,1)$ ; inconnue libre après échelonnement). |
| systemes-lineaires | `exercices/…/systemes-lineaires-calcul-2.md` | O, E | Corrigé fondé sur le déterminant (postérieur) ; l'unicité n'était pas justifiée sans lui. | Déterminant supprimé ; corrigé par analyse (implications) puis synthèse (vérification). |
| pivot-de-gauss | fiche, cartes `#equivalence`, `#rang`, `#inverse` | O | Équivalence justifiée par des matrices inversibles ; rang. | Équivalence justifiée par la réversibilité des opérations ; rang et inverse en renvois. |
| pivot-de-gauss | `exercices/…/pivot-de-gauss-calcul-1.md` | O | Calcul d'inverse : relève de `matrices-inversibles` (plus loin dans l'étape). | Rattaché à `matrices-inversibles` (puis `pivot-de-gauss`). |
| pivot-de-gauss | `exercices/…/pivot-de-gauss-critique-1.md` | O | Matrice non inversible et déterminant dans le corrigé. | Remplacés par la non-réversibilité et une vérification de la solution. |
| pivot-de-gauss | `exercices/…/pivot-de-gauss-vf-1.md` | O, T | « Même noyau », $GL_n$, image : notions postérieures. | Énoncé reformulé en systèmes homogènes (même réponse : vrai) ; contre-exemple sur les seconds membres ; titre ajusté. |
| calcul-matriciel | fiche | O, E | « Espace vectoriel de dimension $np$ », « anneau » ; $E_{ij}$ et $\delta_{jk}$ utilisés sans définition. | Définition de $E_{ij}$ et de $\delta$ ajoutée ; espace vectoriel et anneau en renvois. |
| calcul-matriciel | `qcm/…/calcul-matriciel-qcm-3.md`, carte `#simplifier` | O | Simplification par une matrice inversible (notion suivante). | Choix remplacé par $A = \lambda I_n$, $\lambda \neq 0$ ; carte : contre-exemple d'abord, inversible en renvoi. |
| calcul-matriciel | `exercices/…/calcul-matriciel-critique-1.md` | O | Indice et conclusion par les symétries (applications linéaires, bien plus loin). | Indice concret ; conclusion par le calcul complet des solutions de $A^2 = I_2$ ($\pm I_2$ et $a^2 + bc = 1$, $d = -a$). |
| matrices-inversibles | fiche, carte `#criteres` | O | Caractérisations par rang, base, déterminant ; « groupe » ; transposée. | Caractérisations limitées à celles que donne le pivot ; rang et déterminant en renvois ; règle $(A^\top)^{-1}$ laissée à `transposition`. |
| matrices-inversibles | `qcm/…/matrices-inversibles-qcm-1.md`, `…-qcm-3.md`, `exercices/…/matrices-inversibles-calcul-1.md`, `…-calcul-2.md`, `…-vf-1.md` | O | Le mot « déterminant » pour $ad - bc$ ; vérification par un déterminant $3 \times 3$. | Remplacé par $ad - bc$ (défini dans la fiche) ; vérification par déterminant retirée. |
| matrices-inversibles | `qcm/…/matrices-inversibles-qcm-2.md` | O | Choix sur la transposée (notion suivante). | Remplacé par $(A^2)^{-1} = (A^{-1})^2$. |
| transposition | fiche, cartes `#invariants`, `#decomposition` | O | Rang, déterminant, trace, somme directe, dimensions. | Unicité de la décomposition symétrique + antisymétrique prouvée à la main ; le reste en « Plus loin ». |
| transposition | `qcm/…/transposition-qcm-2.md` | O | Dimensions de $\mathcal{S}_3$ et $\mathcal{A}_3$. | Rattaché à `bases-dimension` (puis `transposition`) ; explication sans « supplémentaires ». |
| transposition | `exercices/…/transposition-calcul-1.md` | O | Unicité par la somme directe. | Unicité prouvée directement. |
| transposition | `exercices/…/transposition-demo-1.md` | O | Sous-espaces supplémentaires, noyaux d'applications linéaires. | Rattaché à `somme-directe` (puis `transposition`), `utilise: [sous-espaces-vectoriels, bases-dimension]` ; preuve des sous-espaces sans noyau. |
| transposition | `exercices/…/transposition-demo-2.md` | O | $\operatorname{Ker}$, rang, théorème du rang. | Rattaché à `rang-matrice` (puis `transposition`), `utilise: [noyau-image, theoreme-du-rang]`. |
| graphes-et-matrices | fiche | E | La carte `#degre` et le QCM 1 utilisent « diagonale de $M^2$ = degrés », absent de la fiche. | Ajouté à la fiche. Calculs de $M^2$, $M^3$ et des états stables vérifiés. |

### Étape « PGCD, Bézout, Gauss »

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| pgcd-ppcm | `exercices/…/pgcd-ppcm-demo-1.md` | O | Énoncé qui invite à utiliser le lemme de Gauss (notion postérieure de l'étape). | Rattaché à `lemme-de-gauss` (puis `pgcd-ppcm`). |
| algorithme-euclide | `exercices/…/algorithme-euclide-calcul-1.md`, `…-critique-1.md` | O | `notions` contient `theoreme-bezout`, postérieur ; l'algorithme étendu est dans la fiche d'Euclide. | `theoreme-bezout` retiré. Calculs vérifiés. |
| theoreme-bezout | carte `#inverse` | O | Inverse dans $\mathbb{Z}/n\mathbb{Z}$ (étape « Congruences », bien postérieure). | Verso reformulé en « inverse modulo $n$ » ($au \equiv 1$), $\mathbb{Z}/n\mathbb{Z}$ en renvoi. |
| theoreme-bezout | `exercices/…/theoreme-bezout-calcul-1.md` | O | La question 2 utilise le lemme de Gauss (notion suivante). | Rattaché à `lemme-de-gauss` (puis `theoreme-bezout`, `algorithme-euclide`). |
| theoreme-bezout | `qcm/…/theoreme-bezout-qcm-3.md` | N | `difficulte: 3` pour une combinaison linéaire directe. | `difficulte: 2`. |
| lemme-de-gauss | `exercices/…/lemme-de-gauss-demo-1.md` | O | Polynômes formels ($X^3 - X - 1$) avant l'étape « Polynômes ». | Reformulé avec une équation polynomiale réelle (niveau lycée) ; mathématiques inchangées. |
| equations-diophantiennes | toutes | — | Rien à corriger : solutions et contre-exemples vérifiés. | — |

### Étape « Espaces vectoriels »

Problème dominant : les **polynômes formels** ($\mathbb{K}[X]$, $\mathbb{K}_n[X]$, divisibilité par $X - a$, intégrité de $\mathbb{R}[X]$) étaient utilisés partout, alors que l'étape « Polynômes » vient bien plus tard. Décision : travailler dans l'espace $\mathcal{P}_n$ des **fonctions polynomiales** réelles de degré au plus $n$ (connu du lycée), de dimension $n+1$ grâce au critère des degrés distincts ; $\mathbb{K}_n[X]$ n'apparaît plus qu'en renvoi. Second problème : formes linéaires, noyaux, hyperplans, supplémentaires et déterminants dans les justifications.

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| espaces-vectoriels | fiche, carte `#axiomes` | O | « $(E,+)$ groupe commutatif » : les groupes viennent plus tard. | Axiomes de $+$ écrits en clair ; « groupe » en renvoi. |
| espaces-vectoriels | fiche, carte `#methode` | O | $\mathbb{K}[X]$, $\mathbb{K}_n[X]$ comme espaces de référence. | Retirés de la liste (mentionnés pour l'étape « Polynômes »). |
| espaces-vectoriels | carte `#dimension-c` | O | Dimension et base (notion postérieure de l'étape). | Verso justifié par le nombre de coordonnées, renvoi à `bases-dimension`. |
| espaces-vectoriels | `qcm/…/espaces-vectoriels-qcm-1.md` | O | Polynômes de degré exactement 2. | Fonctions polynomiales. |
| sous-espaces-vectoriels | fiche | O, E | $\mathbb{K}_n[X]$ ; $F + G$ utilisé (QCM 3, erreurs classiques) sans définition. | Exemples en fonctions polynomiales ; définition de $F + G = \operatorname{Vect}(F \cup G)$ ajoutée. |
| sous-espaces-vectoriels | `qcm/…/sous-espaces-vectoriels-qcm-1.md` | O | « Noyau d'une forme linéaire ». | « Solutions d'une équation linéaire homogène ». |
| sous-espaces-vectoriels | `exercices/…/sous-espaces-vectoriels-vf-1.md` | O | Déterminant. | Remplacé par $ad - bc$. |
| familles-generatrices | fiche, carte `#kx` | O | $\mathbb{K}_n[X]$, $\mathbb{K}[X]$. | Fonctions polynomiales (recto de la carte ajusté, ancre inchangée). |
| familles-generatrices | `exercices/…/familles-generatrices-demo-1.md` | O, T | Puissances de $X - a$ dans $\mathbb{K}_n[X]$ ; remarque sur dimension et Taylor. | Réécrit avec les fonctions $x \mapsto (x-a)^j$ dans $\mathcal{P}_n$ ; remarque en renvoi ; titre ajusté. |
| familles-libres | fiche, carte `#degres` | O | Polynômes de degrés distincts. | Fonctions polynomiales (recto ajusté). |
| familles-libres | `qcm/…/familles-libres-qcm-3.md` | O | Justification par un déterminant $3 \times 3$. | Justification par le système (somme et différences des équations). |
| familles-libres | `exercices/…/familles-libres-critique-1.md`, `…-vf-1.md` | O | « Rang 2 », dimension. | Reformulé ; dimension en renvoi. |
| bases-dimension | fiche, cartes `#dimensions-usuelles`, `#evaluation` | O | $\dim \mathbb{K}_n[X]$, noyau d'une forme linéaire. | $\mathcal{P}_n$ introduit dans la fiche avec $\dim \mathcal{P}_n = n + 1$ ; carte `#evaluation` justifiée par les coordonnées dans $((x-a)^j)$. |
| bases-dimension | `qcm/…/bases-dimension-qcm-1.md`, `…-qcm-2.md` | O | $\mathbb{K}_n[X]$, hyperplan noyau d'une forme linéaire. | $\mathcal{P}_n$ ; dimension 3 justifiée par une équation sur les coefficients. |
| bases-dimension | `exercices/…/bases-dimension-calcul-1.md` | O | (cas déjà repéré) $\mathbb{R}_3[X]$, factorisation par $X^2 - 1$, noyaux d'applications linéaires. | Réécrit dans $\mathcal{P}_3$ : système sur les coefficients, base $(1 - x^2, x - x^3)$, même réponse ($\dim F = 2$). |
| bases-dimension | `exercices/…/bases-dimension-demo-1.md` | O | (cas déjà repéré) Bernstein dans $\mathbb{R}_n[X]$, intégrité de $\mathbb{R}[X]$. | Réécrit dans $\mathcal{P}_n$ : division par $x^m$ pour $x \neq 0$ puis passage à la limite (continuité). |
| base-incomplete | fiche, carte `#consequences`, `qcm/…/base-incomplete-qcm-2.md` | O | Existence d'un supplémentaire (somme directe, étape suivante) ; déterminant dans un exemple. | Supplémentaire en renvoi ; choix du QCM remplacé par l'extraction d'une base ; liberté vérifiée à la main. |
| base-incomplete | `exercices/…/base-incomplete-calcul-1.md` | O | $\mathbb{R}_3[X]$. | $\mathcal{P}_3$. |
| base-incomplete | `exercices/…/base-incomplete-demo-1.md` | O | Supplémentaires et somme directe (étape suivante) ; déterminant. | Rattaché à `somme-directe` (puis `base-incomplete`) ; non-colinéarité vérifiée à la main. |

### Étape « Applications linéaires »

Problèmes dominants : exemples de dimension infinie pris dans $\mathbb{K}[X]$ (dérivation, multiplication par $X$) avant l'étape « Polynômes », remplacés par la dérivation et la prise de primitive sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ ; usages anticipés du théorème du rang, des formes linéaires et des matrices d'endomorphismes. Calculs vérifiés : aucune erreur.

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| somme-directe | `exercices/…/somme-directe-calcul-1.md` | O | « Noyau d'une forme linéaire ». | Plan justifié par deux vecteurs générateurs non colinéaires. |
| somme-directe | `exercices/…/somme-directe-vf-1.md` | O | « $G$ et $H$ sont isomorphes » (isomorphisme vu ensuite). | Phrase retirée. |
| formule-grassmann | fiche, carte `#preuve` | O | Preuve par le théorème du rang ; « hyperplans ». | Présentée comme « plus loin » ; hyperplans remplacés par « sous-espaces de dimension $n-1$ ». |
| formule-grassmann | `exercices/…/formule-grassmann-demo-1.md` | O | Repose sur noyau, isomorphisme, théorème du rang. | Rattaché à `theoreme-du-rang` (puis `formule-grassmann`). |
| applications-lineaires | fiche | O | « Groupe $GL(E)$ » ; dérivation sur $\mathbb{K}[X]$. | Groupe en renvoi ; dérivation de $\mathcal{C}^1$ dans $\mathcal{C}^0$. |
| applications-lineaires | `qcm/…/applications-lineaires-qcm-1.md` | O | $P\mapsto P'$ sur $\mathbb{R}[X]$. | $f\mapsto f'$ de $\mathcal{C}^1$ dans $\mathcal{C}^0$. |
| applications-lineaires | `qcm/…/applications-lineaires-qcm-2.md` | O | Choix « symétrie par rapport à $\mathbb{R}$ parallèlement à $i\mathbb{R}$ » (notion de la fin de l'étape). | Remplacé par « automorphisme du $\mathbb{R}$-espace $\mathbb{C}$ ». |
| noyau-image | fiche, `qcm/…/noyau-image-qcm-2.md` | O | Dérivation sur $\mathbb{K}[X]$, restriction à $\mathbb{R}_n[X]$. | Dérivation sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$, restriction à $\mathcal{P}_n$. |
| noyau-image | `qcm/…/noyau-image-qcm-1.md` | O | Non-injectivité de $\mathbb{R}^3\to\mathbb{R}^2$ affirmée (théorème du rang, notion suivante). | Justifiée par trois images liées dans $\mathbb{R}^2$. |
| noyau-image | `exercices/…/noyau-image-calcul-1.md`, `…-vf-1.md` | O | Théorème du rang invoqué. | Retiré (le calcul direct suffit). |
| theoreme-du-rang | fiche, carte `#dimension-infinie`, `qcm/…/theoreme-du-rang-qcm-3.md` | O | $\mathbb{R}_n[X]$, $\mathbb{K}[X]$, $P\mapsto XP$. | $\mathcal{P}_n$ ; dérivation et primitive $f\mapsto\int_0^x f$ sur $\mathcal{C}^\infty$. |
| theoreme-du-rang | `exercices/…/theoreme-du-rang-ce-1.md` | O | Questions 2 et 3 posées dans $\mathbb{R}[X]$. | Posées dans $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ avec primitive et dérivation. |
| theoreme-du-rang | `exercices/…/theoreme-du-rang-calcul-1.md` | O | $\mathbb{R}_3[X]$ et divisibilité par $(X-1)^2$. | $\mathcal{P}_3$ ; appartenance au noyau vérifiée par le calcul ; réponse inchangée. |
| homotheties-projections-symetries | fiche, carte `#matrices` | O | Matrices d'endomorphismes (étape « Matrices et déterminants »). | Images d'une base adaptée ; matrices diagonales en renvoi (ancre conservée). |
| homotheties-projections-symetries | `exercices/…/homotheties-projections-symetries-calcul-1.md` | O | « Matrice dans la base canonique », trace. | Demande la matrice $A$ telle que $p(v)=Av$ (calcul matriciel) ; vérification par la trace retirée. |
| formes-lineaires-hyperplans | fiche | O | Exemples par la trace et les polynômes de Lagrange. | Signalés « plus loin ». |

### Étape « Groupes »

Problème dominant : exemples pris dans $\mathbb{Z}/n\mathbb{Z}$ et $(\mathbb{Z}/n\mathbb{Z})^\times$ (étape « Congruences »), dans $\mathbb{K}[X]$ (étape « Polynômes ») et avec le déterminant. Remplacés par des groupes et anneaux déjà connus ($GL_2(\mathbb{R})$, $\mathbb{C}^*$, $\mathcal{F}(\mathbb{R},\mathbb{R})$, $\mathbb{Q}(\sqrt2)$), ou activités rattachées à `anneaux-z-nz`. `groupe-symetrique` et `actions-de-groupes` : rien à signaler (calculs de cycles, signatures et orbites vérifiés).

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| groupes-sous-groupes | `qcm/…/groupes-sous-groupes-qcm-3.md` | O | Contre-exemple dans $S_3$ (notion suivante). | Contre-exemple dans $GL_2(\mathbb{R})$, calculé. |
| groupes-sous-groupes | `exercices/…/groupes-sous-groupes-vf-1.md` | O | Exemples $(\mathbb{Z}/2\mathbb{Z})^2$, $(\mathbb{Z}/8\mathbb{Z})^\times$. | Sous-groupe $\{\pm I_2, \pm\operatorname{diag}(1,-1)\}$ de $GL_2(\mathbb{R})$ ; $(\mathbb{Z}/8\mathbb{Z})^\times$ en renvoi. |
| morphismes-groupes | fiche, carte `#exemples` | O | $\det$ et $SL_n$. | Remplacé par $z \mapsto \lvert z\rvert$ ; $\det$ en renvoi dans la fiche. |
| ordre-element-lagrange | fiche | O | Preuve par les sous-groupes de $\mathbb{Z}$ ; exemple dans $\mathbb{Z}/12\mathbb{Z}$. | Preuve par division euclidienne ; exemple dans $\mathbb{C}^*$ ; renvois vers `groupe-symetrique`. |
| ordre-element-lagrange | carte `#reciproque` | O | $A_4$, $S_3$. | Groupe de 4 matrices sans élément d'ordre 4 ; $A_4$ cité comme à venir. |
| ordre-element-lagrange | `qcm/…/ordre-element-lagrange-qcm-1.md`, `exercices/…/ordre-element-lagrange-calcul-1.md` | O | Calculs dans $(\mathbb{Z}/7\mathbb{Z})^\times$ et $(\mathbb{Z}/11\mathbb{Z})^\times$. | Rattachés à `anneaux-z-nz` (puis `ordre-element-lagrange`). |
| ordre-element-lagrange | `qcm/…/ordre-element-lagrange-qcm-2.md` | O | Exemple dans $\mathbb{Z}/15\mathbb{Z}$. | Exemple dans le groupe des racines 15-ièmes de l'unité. |
| ordre-element-lagrange | `exercices/…/ordre-element-lagrange-vf-1.md` | O | Repose sur le calcul dans $S_3$. | Rattaché à `groupe-symetrique` en premier. |
| anneaux-corps | fiche, cartes `#inversibles`, `#non-integre` | O | $\mathbb{Z}/6\mathbb{Z}$, $\mathbb{Z}/p\mathbb{Z}$, $\mathbb{K}[X]$. | Anneau non intègre $\mathcal{F}(\mathbb{R},\mathbb{R})$ (indicatrices) ; inversibles de $\mathcal{M}_n(\mathbb{K})$ ; le reste en renvoi. |
| anneaux-corps | `qcm/…/anneaux-corps-qcm-1.md` | O | Choix $\mathbb{Z}/7\mathbb{Z}$ et $\mathbb{R}[X]$. | Remplacés par $\mathbb{Q}(\sqrt2)$ (corps) et $\mathcal{F}(\mathbb{R},\mathbb{R})$ (pas un corps) ; confusion `znz-corps-si-impair` retirée. |
| anneaux-corps | `exercices/…/anneaux-corps-demo-1.md` | O | Application à $\mathbb{Z}/p\mathbb{Z}$. | Signalée « plus loin ». |
| anneaux-corps | `exercices/…/anneaux-corps-vf-1.md` | O | Contre-exemple dans $\mathbb{Z}/4\mathbb{Z}$. | Rattaché à `anneaux-z-nz` en premier (il l'était en second). |

### Étape « Matrices et déterminants »

Problèmes : $\mathbb{R}_2[X]$ encore utilisé (remplacé par $\mathcal{P}_2$), trace jamais définie dans le chemin bac+5 alors qu'elle sert d'invariant, déterminant, polynôme caractéristique et valeurs propres utilisés avant leur notion. Une **erreur de calcul** corrigée. `determinant` et `calcul-determinants` : rien à signaler (calculs de Sarrus, Vandermonde, blocs et récurrence vérifiés).

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| matrice-application-lineaire | fiche, carte `#derivation`, `qcm/…/matrice-application-lineaire-qcm-2.md` | O | Dérivation et translation sur $\mathbb{R}_2[X]$. | Mêmes applications sur $\mathcal{P}_2$, base $(1,x,x^2)$ ; réponses inchangées. |
| matrice-application-lineaire | `exercices/…/matrice-application-lineaire-calcul-2.md` | O | $\mathbb{R}_2[X]$ ; inversibilité par $\det A$ (notion postérieure). | $\mathcal{P}_2$ ; inversibilité par résolution du système homogène. |
| changement-de-base | carte `#controle` | O | Vecteurs propres, valeurs propres. | Formulé avec $Au_j=\lambda_ju_j$. |
| changement-de-base | `qcm/…/changement-de-base-qcm-3.md` | O | « Matrice orthogonale » (étape euclidienne). | « Si $P^{\top}=P^{-1}$ ». |
| changement-de-base | `exercices/…/changement-de-base-calcul-2.md` | O | Base de Taylor dans $\mathbb{R}_2[X]$. | Dans $\mathcal{P}_2$, avec vérification par développement. |
| changement-de-base | `exercices/…/changement-de-base-critique-1.md` | **E**, O | **Produit intermédiaire faux** : $AP$ écrit $\begin{pmatrix}3&-1\\0&2\end{pmatrix}$ au lieu de $\begin{pmatrix}3&-2\\0&2\end{pmatrix}$ (le résultat final était juste) ; « vecteurs propres ». | Calcul corrigé ; contrôle formulé sans vocabulaire propre. |
| rang-matrice | `qcm/…/rang-matrice-qcm-3.md` | O | Explication par le déterminant. | Par l'échelonnement. |
| matrices-equivalentes-semblables | fiche, cartes `#invariants`, `#contre-exemple` | O, E | Trace jamais définie dans le chemin bac+5 ; déterminant, polynôme caractéristique comme invariants. | Définition de la trace et de $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ ajoutée ; invariants disponibles (rang, trace, $A^2=A$, $A^k=0$) ; les autres signalés « plus loin ». |
| matrices-equivalentes-semblables | `qcm/…/…-qcm-1.md`, `…-qcm-2.md` | O | Choix fondés sur déterminant et polynôme caractéristique. | Remplacés par trace, rang, diagonale. |
| matrices-equivalentes-semblables | `qcm/…/…-qcm-3.md` | O | Diagonalisabilité invoquée. | Matrice de passage explicite ($Au=0$, $Av=5v$). |
| matrices-equivalentes-semblables | `exercices/…/…-demo-1.md` | O | Diagonalisabilité. | Rattaché à `diagonalisation`. |
| matrices-equivalentes-semblables | `exercices/…/…-demo-2.md` | O | Vecteurs propres, invariance du déterminant. | Rattaché à `elements-propres`. |
| matrices-equivalentes-semblables | `exercices/…/…-vf-1.md` | O | Déterminant. | Rattaché à `determinant` ; renvoi vers l'exercice précédent explicité. |
| determinant-endomorphisme | `exercices/…/determinant-endomorphisme-calcul-1.md` | O, T | $\mathbb{R}_2[X]$. | $\mathcal{P}_2$ ; titre « … sur les fonctions polynomiales ». |
| elements-propres | fiche, carte `#annulateur` | O | « $P(f)=0$ » (polynômes d'endomorphismes). | Relation $a_0\mathrm{id}+\dots+a_mf^m=0$ écrite en clair ; renvoi. |
| elements-propres | `qcm/…/elements-propres-qcm-1.md`, `…-qcm-2.md` | O | Trace et déterminant comme somme et produit des valeurs propres ; polynôme caractéristique. | Explications directes ($A-5I_2$ inversible, vecteur propre $(1,-i)$ calculé). |
| elements-propres | `exercices/…/elements-propres-calcul-1.md` | O | $\mathbb{R}_n[X]$. | $\mathcal{P}_n$. |

### Étape « Congruences »

Étape saine : tous les calculs (puissances modulaires, inverses, Euclide étendu, restes chinois, indicatrice) ont été refaits et sont justes. Seules quelques références anticipées ont été reprises. `congruences` (fiche), `sous-groupes-de-z`, `theoreme-chinois`, `groupes-cycliques`, `indicatrice-euler` : rien à signaler.

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| congruences | `qcm/…/congruences-qcm-2.md` | O | « $\mathbb{Z}/8\mathbb{Z}$ n'est pas intègre » (notion postérieure). | Justification par $8 \mid (a-b)(a+b)$. |
| petit-theoreme-fermat | fiche, carte `#lagrange` | O | Preuve dans $(\mathbb{Z}/p\mathbb{Z})^\times$ (notion postérieure). | Groupe des restes non nuls modulo $p$ décrit directement ; notation $(\mathbb{Z}/p\mathbb{Z})^\times$ en renvoi. |
| anneaux-z-nz | fiche, carte `#z8` | O | « Cyclique » (notion postérieure de l'étape). | « Engendré par un seul élément » (ancre conservée) ; renvoi dans la fiche. |
| anneaux-z-nz | `exercices/…/anneaux-z-nz-vf-1.md` | O | Théorème chinois en alternative. | Signalé « plus loin ». |
| groupe-racines-unite | `exercices/…/groupe-racines-unite-calcul-1.md` | O | Relations coefficients-racines (étape « Polynômes »). | Rattaché à `relations-coefficients-racines` en premier. |
| groupe-racines-unite | `qcm/…/groupe-racines-unite-qcm-3.md` | O | « Racines de $X^n - 1$ ». | « Solutions de $z^n = 1$ ». |

### Étape « Polynômes » (avec `decomposition-elements-simples`, étape « Intégrales généralisées »)

Étape saine : divisions, Euclide-Bézout, multiplicités, relations coefficients-racines, factorisations, polynômes de Lagrange et éléments simples ont été recalculés ; tout est juste. Quelques usages anticipés de d'Alembert-Gauss et du polynôme caractéristique, et une formulation trompeuse. `polynomes-generalites`, `division-euclidienne-polynomes`, `racines-multiplicite`, `factorisation-r-c`, `interpolation-lagrange` : rien à signaler (`division-euclidienne-polynomes-calcul-2` porte déjà `racines-multiplicite` en notion secondaire et n'utilise que la dérivation, connue du lycée).

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| arithmetique-polynomes | fiche | O | Critère « premiers entre eux ⇔ pas de racine complexe commune » sans dire qu'il repose sur d'Alembert-Gauss (plus loin). | Sens direct justifié par Bézout ; réciproque renvoyée à `theoreme-dalembert-gauss`, « vu plus loin ». |
| arithmetique-polynomes | `exercices/…/arithmetique-polynomes-demo-1.md` | O | Racines simples, polynôme scindé : multiplicité (notion suivante). | Rattaché à `racines-multiplicite` en premier. |
| relations-coefficients-racines | fiche | O | « Scindé sur $\mathbb{C}$ » renvoyé à d'Alembert-Gauss (notion suivante). | « Vu plus loin » ; cas des degrés 2 et 3 réels justifié directement. |
| relations-coefficients-racines | `exercices/…/relations-coefficients-racines-critique-1.md` | O | Ligne 1 invoque d'Alembert-Gauss. | Existence des trois racines justifiée par les valeurs intermédiaires puis un trinôme ; `ligne_fautive: 3` inchangée. |
| theoreme-dalembert-gauss | carte `#valeur-propre` | O | Polynôme caractéristique (étape « Réduction »). | Formulée avec $\lambda \mapsto \det(\lambda I_n - M)$, polynomiale de degré $n$. |
| theoreme-dalembert-gauss | `exercices/…/theoreme-dalembert-gauss-demo-2.md` | O | Démonstration entièrement fondée sur $\chi_M$. | Rattaché à `polynome-caracteristique` en premier. |
| decomposition-elements-simples | `exercices/…/decomposition-elements-simples-critique-1.md` | E | « Coefficients justes par chance » : c'est en fait une règle (la partie entière n'a pas de pôle). | Corrigé reformulé. |

### Étape « Réduction » (avec `trace`, `polynomes-endomorphisme` du chemin bac+3, et `matrices-symetriques-reelles`, étape « Espaces euclidiens » bac+3)

Étape saine : polynômes caractéristiques, diagonalisations, trigonalisations, puissances et décompositions spectrales recalculés et justes. `chaines-de-markov` appartient au domaine probabilités et n'est pas relue ici. `polynome-caracteristique`, `puissances-matrices`, `matrices-symetriques-reelles` : rien à signaler. Les matrices orthogonales, définies seulement à l'étape « Isométries », sont redéfinies dans la fiche `matrices-symetriques-reelles` ($O^\top O = I_n$) : pas de dépendance cachée.

| Notion | Fichier | Type | Problème | Décision |
|---|---|---|---|---|
| trace | fiche, carte `#valeurs-propres` | O | $\chi_A$ (notion suivante du chemin bac+3). | Signalé « notion suivante » ; ancre conservée. |
| trace | `qcm/…/trace-qcm-3.md` | O | Question entièrement fondée sur $\chi_A$. | Rattaché à `polynome-caracteristique` en premier. |
| diagonalisation | `exercices/…/diagonalisation-vf-1.md` | O | Théorème de trigonalisation (notion suivante) invoqué en conclusion. | Signalé « notion suivante », avec lien. |
| trigonalisation | `exercices/…/trigonalisation-demo-1.md` | O | Remarque finale par Cayley-Hamilton, absent du chemin bac+5 et postérieur dans le chemin bac+3. | Marquée « pour aller plus loin », avec lien. |
| polynomes-endomorphisme | `exercices/…/polynomes-endomorphisme-calcul-2.md` | E | `reponse` écrite avec $A^n$ et $2^n$ alors que l'énoncé note l'exposant $k$ ($n$ est la taille). | `reponse: 'A^k=(2^k-1)A+(2-2^k)I_n'`. |
