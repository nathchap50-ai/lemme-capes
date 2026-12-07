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
