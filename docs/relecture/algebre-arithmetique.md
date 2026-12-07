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

_(mis à jour à la fin de la relecture, voir plus bas)_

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
