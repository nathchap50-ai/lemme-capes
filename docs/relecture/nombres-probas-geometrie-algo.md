# Relecture : nombres et ensembles, probabilités et statistiques, géométrie, algorithmique

Relecture des contenus rédigés pour Lemme (fiches, cartes, QCM, exercices) des domaines `nombres-ensembles`, `probabilites-statistiques`, `geometrie` et `algorithmique`, après le premier essai de la candidate (7 décembre 2026). Les fichiers restent `origine: lemme`, `relecture: a-relire` : cette relecture est faite par l'assistant, pas par un humain.

Ordre suivi : « chemin écrit 1 » (étapes de `contenus/parcours/capes-ext-bac5-2027.yaml` sans les étapes de didactique, `calcul-numerique` et `geometrie-college` en dernier).

## Critères

1. **Lien avec le cours** : l'activité n'utilise que ce que sa fiche définit, des notions antérieures dans le chemin, ou des bases du collège et du lycée. Antérieur : noté dans `utilise:`. Postérieur : corrigé (rattachement à une autre notion, fiche complétée ou énoncé réécrit).
2. **Exactitude** : hypothèses complètes, corrigé juste, contre-exemples vérifiés, cohérence entre `reponse`, `ligne_fautive`, cases `[x]` et corrigé.
3. **Niveau** : candidat bac+5 ; pas de calcul de collège déguisé ; `difficulte` cohérente.
4. **Titre** fidèle au contenu.

Aucun fichier, `id` d'activité ou ancre de carte n'a été renommé.

## Décompte

DECOMPTE

## Détail par notion

Légende des types de problème : **ordre** (s'appuie sur une notion postérieure), **cours** (la fiche ne contient pas ce qui est utilisé), **exactitude**, **niveau**, **titre**, **doublon**, **rédaction** (justification incomplète, formulation).

### Étape « Logique, raisonnement, relations »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| logique-connecteurs | `logique-connecteurs-demo-1` | **ordre / cours** : porte sur la contraposée, définie dans `negation-contraposee` et non dans la fiche ; **niveau** : simple table de vérité ; **titre** | Rattaché à `negation-contraposee` (même étape, notion principale), `logique-connecteurs` en seconde notion ; ajout d'une question 4 quantifiée (contraposée et négation de « paire et croissante ⇒ constante », avec preuve) ; difficulté 1 → 2 ; titre « Contraposée et négation d'une implication » | `exercices/nombres-ensembles/logique-connecteurs-demo-1.md` |
| logique-connecteurs | autres (3 QCM, critique, vrai-faux), cartes | RAS | — | — |
| quantificateurs | 3 QCM, critique, vrai-faux, cartes | RAS (cartes `limite` et `continuite` : la définition est donnée au verso, c'est un exercice de négation) | — | — |
| negation-contraposee | 3 QCM, contre-exemple, critique, vrai-faux, cartes | RAS (`qcm-3` utilise $i^2 = -1$, base du lycée, et reprend le vrai-faux 21 de 2026) | — | — |
| types-de-raisonnement | `types-de-raisonnement-critique-1` | **doublon** : même équation $\sqrt{x+2} = x$ que `logique-connecteurs-critique-1`, dans la même étape ; **niveau** | Réécrit : équation fonctionnelle $f(x)f(y) - f(xy) = x + y$, ligne fautive = cas $f(0) = 0$ oublié ; analyse-synthèse, disjonction de cas et absurde. Nouvelle confusion `cas-oublie` | `exercices/nombres-ensembles/types-de-raisonnement-critique-1.md`, `confusions/nombres-ensembles.yaml` |
| types-de-raisonnement | `types-de-raisonnement-vf-1`, carte `disjonction` | **ordre** : corrigé rédigé avec les congruences (étape « Congruences ») | Disjonction écrite avec $n = 3k$, $3k+1$, $3k+2$ | `exercices/nombres-ensembles/types-de-raisonnement-vf-1.md`, `cartes/nombres-ensembles/types-de-raisonnement.md` |
| raisonnement-par-recurrence | 3 QCM, critique, démonstration, vrai-faux, cartes | RAS (calculs vérifiés : $n^2 \leq 2^n$ faux pour $n = 3$ seulement, $9 \nmid 10^n + 1$) | — | — |
| ensembles-operations | `ensembles-operations-calcul-1` | **ordre** : c'est un dénombrement (applications de $E$ dans un ensemble à 3 éléments, binôme) | Rattaché à `cardinal-ensemble-fini` (étape « Applications et dénombrement »), `ensembles-operations` en seconde notion ; `utilise: [formule-du-binome]` | `exercices/nombres-ensembles/ensembles-operations-calcul-1.md` |
| relations-equivalence | `relations-equivalence-calcul-1` | **rédaction** : « le carré modulo 5 ne dépend que du reste » affirmé sans preuve | Ajout de $a = 5q + r \Rightarrow a^2 = 5(5q^2 + 2qr) + r^2$ (la notation $\equiv$ est définie dans la fiche) | `exercices/nombres-ensembles/relations-equivalence-calcul-1.md` |
| relations-equivalence | `relations-equivalence-ce-1` | **ordre** : s'appuie sur la compatibilité des congruences et le petit théorème de Fermat | Preuve autonome par factorisation de $a'^b - a^b$ ; la remarque sur Fermat est signalée « pour plus tard », avec lien | `exercices/nombres-ensembles/relations-equivalence-ce-1.md` |
| relations-ordre | `relations-ordre-ce-1` | **rédaction** : « un élément contenant les deux autres » pour une partie à deux éléments | « contenant l'autre » | `exercices/nombres-ensembles/relations-ordre-ce-1.md` |
| relations-ordre | autres, cartes | RAS (`qcm-2` utilise PGCD et PPCM, bases du collège) | — | — |
