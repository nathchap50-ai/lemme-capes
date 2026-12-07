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

- **Relu** : 117 fiches, 117 fichiers de cartes, 650 activités (290 QCM, 360 exercices) des quatre domaines, et les confusions associées.
- **Modifié** : 79 activités (76 exercices, 3 QCM), 3 fiches, 2 fichiers de cartes, 1 fichier de confusions ; `utilise:` ajouté à 21 activités.
- **Par type de problème** (une ligne du tableau peut en cumuler plusieurs) :
  - **niveau** : 57 lignes. C'est de loin le défaut le plus fréquent : un exercice de calcul de difficulté 1 réduit à une application directe (calcul de collège, formule de terminale). Correction type : la question existante devient la question 1, une question 2 de niveau concours la prolonge ; titre, `difficulte`, `duree` et `reponse` mis à jour.
  - **ordre** : 13 lignes (congruences, lemme de Gauss, produit matriciel, déterminant, Bienaymé-Tchebychev, relations coefficients-racines… utilisés avant leur étape). Corrigés par rattachement à une notion plus tardive, par une preuve autonome ou en retirant la notion secondaire superflue.
  - **exactitude** : 4 (distracteur mal calculé, repère $p\pm\frac1{\sqrt n}$ appliqué à tort, inégalité fausse sur le minimum de deux exponentielles, phrase fausse sur les parties infinies de $\mathbb N$).
  - **cours** : 3 (contraposée, différence symétrique, arctangente utilisées sans être définies à cet endroit).
  - **rédaction** : 5 ; **doublon** : 1 ; **titre** : ajusté avec chaque correction de niveau.
- **Tests** : `validite.test.ts` passe sans avertissement ; `npm run check` : 0 erreur. `ordre.test.ts` échoue encore sur 31 cas, tous dans les autres domaines (liste ci-dessous) ; aucun dans les quatre domaines relus, pour les deux parcours.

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

### Étape « Des entiers aux réels »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| entiers-naturels | 3 QCM, 2 démonstrations, vrai-faux, cartes | RAS | — | — |
| construction-z-q | 3 QCM, critique, démonstration, vrai-faux, cartes | RAS (produit de classes de `qcm-3` recalculé) | — | — |
| corps-des-reels | carte `inverse` | **rédaction** : « $-1 \leq 1$ mais $\frac{1}{-1} \leq \frac{1}{1}$ » ne montre pas l'inégalité qui échoue | « et pourtant $\frac{1}{1} \leq \frac{1}{-1}$ est faux » | `cartes/nombres-ensembles/corps-des-reels.md` |
| corps-des-reels | 3 QCM, contre-exemple, démonstration, vrai-faux | RAS (calculs de `ce-1` vérifiés) | — | — |
| borne-superieure | 3 QCM, calcul, démonstration, vrai-faux, cartes | RAS (la convergence de suites utilisée est celle du lycée) | — | — |
| propriete-archimede-partie-entiere | `propriete-archimede-partie-entiere-calcul-1` | **niveau** : compter les multiples de 7 jusqu'à 1000, calcul de collège | Question ajoutée : plus grande puissance de 7 divisant $1000!$ (formule de Legendre, $e = 164$) ; difficulté 1 → 2 ; `reponse` mise à jour | `exercices/nombres-ensembles/propriete-archimede-partie-entiere-calcul-1.md` |
| propriete-archimede-partie-entiere | autres, cartes | RAS | — | — |
| densite-dans-r | 3 QCM, calcul, démonstration, vrai-faux, cartes | RAS ($\lfloor 101\sqrt{2} \rfloor = 142$ vérifié) | — | — |
| nombres-decimaux-approximations | `nombres-decimaux-approximations-demo-1` | **ordre** : le sens direct utilise le lemme de Gauss (étape « PGCD, Bézout, Gauss ») | Preuve par l'unicité de la décomposition en facteurs premiers (base du collège) ; le lemme de Gauss reste en variante, avec lien ; indice 3 et étape clé ajustés | `exercices/nombres-ensembles/nombres-decimaux-approximations-demo-1.md` |
| nombres-decimaux-approximations | autres, cartes | RAS ($\frac{47}{22}$ vérifié ; $0{,}999\ldots = 1$ par la somme géométrique du lycée) | — | — |
| nombres-irrationnels | 2 QCM, calcul, critique, démonstration, cartes | RAS (factorisation de $2X^3 + X^2 + X - 1$ vérifiée ; le théorème des racines rationnelles est énoncé dans la fiche) | — | — |

### Étape « Applications et dénombrement »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| applications-injections-surjections | 3 QCM, calcul, critique, démonstration, vrai-faux, cartes | RAS (`qcm-3` utilise $\exp$ et $x^3$, bases du lycée) | — | — |
| image-directe-reciproque | 2 QCM, calcul, démonstration, vrai-faux, cartes | RAS ($f([0,3])$ et $f^{-1}([0,3])$ vérifiés) | — | — |
| cardinal-ensemble-fini | `cardinal-ensemble-fini-vf-1` | **ordre** : remarque finale sur une variable à densité (étape « Lois discrètes, lois à densité ») | Exemple remplacé par un univers fini avec un événement élémentaire de probabilité nulle | `exercices/probabilites-statistiques/cardinal-ensemble-fini-vf-1.md` |
| cardinal-ensemble-fini | autres, cartes ; reçoit `ensembles-operations-calcul-1` | RAS (crible : 734 vérifié) | — | — |
| listes-arrangements | 3 QCM, calcul, critique, vrai-faux, cartes | RAS ($26^4 - 25^4 = 66\,351$, $1260$ vérifiés) | — | — |
| combinaisons | 3 QCM, calcul, critique, démonstration, cartes | RAS ($\frac{1841}{3596}$, $8512$ vérifiés) | — | — |
| formule-du-binome | `formule-du-binome-ce-1`, `formule-du-binome-qcm-2` | **ordre** : portent sur le produit matriciel (et les matrices symétriques), vus à l'étape « Systèmes linéaires et calcul matriciel » | Rattachés à `calcul-matriciel` (notion principale), `formule-du-binome` en seconde notion ; `utilise: [transposition]` pour le QCM | `exercices/probabilites-statistiques/formule-du-binome-ce-1.md`, `qcm/probabilites-statistiques/formule-du-binome-qcm-2.md` |
| formule-du-binome | `formule-du-binome-vf-1` | **cours** : différence symétrique $\Delta$ non définie dans les fiches | Définie dans le corrigé | `exercices/probabilites-statistiques/formule-du-binome-vf-1.md` |
| formule-du-binome | qcm-1, calcul, démonstration, cartes | RAS ($S = 32\,896$ vérifié). La carte `non-commutation` garde l'exemple matriciel, qui figure dans la fiche | — | — |

### Étape « Nombres complexes »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| complexes-forme-algebrique | 3 QCM, calcul, critique, démonstration, cartes | RAS | — | — |
| complexes-module-conjugue | 3 QCM, calcul, démonstration, vrai-faux, cartes | RAS | — | — |
| complexes-argument | fiche (et `complexes-argument-critique-1`, carte `arctan`) | **cours** : l'arctangente est utilisée sans être définie ; elle n'est vue qu'à l'étape « Fonctions usuelles » | Fiche complétée d'une parenthèse qui la définit, avec lien vers `fonctions-trigonometriques-reciproques` | `notions/nombres-ensembles/complexes-argument.md` |
| complexes-argument | 3 QCM, calcul, vrai-faux | RAS ($\cos\frac{7\pi}{12}$, $(1+i)^{10}$ vérifiés) | — | — |
| exponentielle-complexe | 3 QCM, calcul, critique, vrai-faux, cartes | RAS (le logarithme réel du calcul est une base du lycée) | — | — |
| trigonometrie-par-les-complexes | 3 QCM, calcul, critique, 2 démonstrations, cartes | RAS (linéarisations de $\cos^4$, $\sin^3$ vérifiées ; l'intégrale de `calcul-1` est du niveau terminale) | — | — |
| racines-n-iemes-unite | `racines-n-iemes-unite-vf-1` | **ordre** : seconde preuve par les relations coefficients-racines (étape « Polynômes ») | Présentée comme remarque « pour plus tard », avec lien | `exercices/nombres-ensembles/racines-n-iemes-unite-vf-1.md` |
| racines-n-iemes-unite | 3 QCM, calcul, critique, démonstration, cartes | RAS ($\cos\frac{2\pi}{5}$, $z^3 = 8i$ vérifiés) | — | — |
| second-degre-complexe | 3 QCM, calcul, critique, vrai-faux, cartes | RAS (discriminants et racines recalculés) | — | — |

### Étape « Probabilités sur un univers fini »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| experience-aleatoire | 3 QCM, calcul, vrai-faux, cartes | RAS | — | — |
| espaces-probabilises-finis | 3 QCM, calcul, contre-exemple, vrai-faux, démonstration, cartes | RAS | — | — |
| equiprobabilite | `equiprobabilite-qcm-2` | **exactitude** : le distracteur « avec remise » valait $\frac{54}{125}$ alors que $3\times\left(\frac{4}{10}\right)^2\times\frac{6}{10}=\frac{36}{125}$ ($\frac{54}{125}$ correspond à deux noires) | Valeur corrigée | `qcm/probabilites-statistiques/equiprobabilite-qcm-2.md` |
| equiprobabilite | 2 autres QCM, calcul, critique, vrai-faux, cartes | RAS ($\frac{351}{3596}$, $\frac{1}{7192}$, $\frac{671}{1296}$ vérifiés) | — | — |
| probabilites-conditionnelles | 3 QCM, calcul, critique, vrai-faux, cartes | RAS | — | — |
| arbres-ponderes | 2 QCM, calcul, critique, vrai-faux, cartes | RAS. Niveau lycée (difficulté 1 cohérente) ; gardé, c'est l'outil attendu à l'oral et en exercice | — | — |
| probabilites-totales | 2 QCM, calcul, critique, démonstration, cartes | RAS ($\frac{21}{128}$, $\frac{11}{24}$ vérifiés) | — | — |
| formule-de-bayes | 2 QCM, calcul, critique, vrai-faux, cartes | RAS ($\frac{10}{21}$, $\frac56$, $\frac{1}{2{,}999\,999}$ vérifiés) | — | — |
| independance-evenements | 3 QCM, calcul, contre-exemple, démonstration, vrai-faux, cartes | RAS (contre-exemples sur $\llbracket 1,8\rrbracket$ et deux lancers vérifiés ; $0{,}846$) | — | — |

### Étape « Géométrie repérée »

Toutes les notions de l'étape sont du programme de seconde ou de première. Les QCM et vrai-faux de rappel restent tels quels ; les exercices de calcul qui n'étaient qu'une application directe d'une formule de lycée reçoivent une question de niveau concours, dans la même notion.

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| vecteurs-plan | `vecteurs-plan-calcul-1` | **niveau** : simple condition de colinéarité ($m^2 - 16 = 0$) | Ajout : décomposition dans une base par déterminants (formules de Cramer), démonstration et application ; titre, difficulté 2, durée 15 | `exercices/geometrie/vecteurs-plan-calcul-1.md` |
| vecteurs-plan | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| reperage | `reperage-calcul-1` | **niveau** : arc de méridien, calcul de 3e | Ajout : arc de parallèle contre arc de grand cercle entre deux villes à 60° N ($1600\pi$ contre $6400\arccos\frac34$), par les coordonnées sphériques de la fiche ; `utilise: [fonctions-trigonometriques-reciproques]` ; titre, difficulté 2 | `exercices/geometrie/reperage-calcul-1.md` |
| reperage | `reperage-vf-1` | **ordre** (même étape) : se sert du produit scalaire | `utilise: [produit-scalaire-plan]` | `exercices/geometrie/reperage-vf-1.md` |
| reperage | 2 QCM, démonstration, cartes | RAS | — | — |
| equations-droites | `equations-droites-calcul-1` | **niveau** : application directe de la formule de distance | Ajout : bissectrices de deux droites comme lieu des points équidistants, et leur orthogonalité ; titre, difficulté 2 | `exercices/geometrie/equations-droites-calcul-1.md` |
| equations-droites | `equations-droites-vf-1` | **ordre** (même étape) : se sert du produit scalaire | `utilise: [produit-scalaire-plan]` | `exercices/geometrie/equations-droites-vf-1.md` |
| equations-droites | 2 QCM, critique, cartes | RAS | — | — |
| alignement-intersection | `alignement-intersection-calcul-1` | **niveau** : système $2\times 2$ de collège | Ajout : faisceau de droites de sommet $I$ (toutes les droites par $I$ sauf $\mathcal{D}'$) ; titre, difficulté 2 | `exercices/geometrie/alignement-intersection-calcul-1.md` |
| alignement-intersection | 2 QCM, démonstration, vrai-faux, cartes | RAS (positions relatives dans l'espace : traitées dans la fiche elle-même) | — | — |
| produit-scalaire-plan | `produit-scalaire-plan-calcul-1` | **niveau** : cosinus d'un angle en coordonnées | Ajout : identité de Lagrange, $\lvert\det\rvert = \lVert\vec u\rVert\,\lVert\vec v\rVert\sin\theta$, sinus et aire ; `utilise: [relations-metriques-triangle]` (même étape) ; titre, difficulté 2 | `exercices/geometrie/produit-scalaire-plan-calcul-1.md` |
| produit-scalaire-plan | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| cercle-equation | `cercle-equation-calcul-1` | **niveau** : tangente en un point donné | Ajout : équation générale de la tangente, tangentes issues d'un point extérieur, cercle orthoptique ; titre, difficulté 2 | `exercices/geometrie/cercle-equation-calcul-1.md` |
| cercle-equation | 2 QCM, critique, vrai-faux, cartes | RAS | — | — |
| relations-metriques-triangle | 2 QCM, calcul, critique, démonstration, cartes | RAS (Héron 13-14-15, $R = \frac{65}{8}$, $\sqrt3 \pm 1$ vérifiés). La fiche s'appuie sur `trigonometrie-triangle-rectangle` et `angle-inscrit-angle-au-centre` (étape « Géométrie du collège ») : à surveiller si cette étape passe en fin de chemin | — | — |

### Étape « Algorithmique : les bases »

Les QCM et critiques reprennent des erreurs d'élèves de lycée : c'est le format des items Python de l'écrit et des questions de l'oral, on les garde. Seuls deux exercices de calcul se réduisaient à une exécution pas à pas.

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| variables-affectation | `variables-affectation-calcul-1` | **niveau** : simple trace d'un programme de cinq lignes | Ajout : trace littérale et réécriture en une seule affectation simultanée ; titre, difficulté 2 | `exercices/algorithmique/variables-affectation-calcul-1.md` |
| variables-affectation | 3 QCM, critique, vrai-faux, cartes | RAS (`-7 // 2`, `-7 % 3` vérifiés) | — | — |
| instructions-conditionnelles | 3 QCM, calcul, critique, vrai-faux, cartes | RAS. La référence à « l'item 28 du vrai-faux 2025 » de la fiche n'a pas pu être vérifiée (sujet non disponible ici) | — | — |
| boucles | 3 QCM, calcul, critique, démonstration, vrai-faux, cartes | RAS ($0{,}1$ ajouté dix fois vérifié en Python). Référence « rapport du jury bac+5 2026, p. 35 » non vérifiée | — | — |
| fonctions-python | 3 QCM, calcul, critique, vrai-faux, cartes | RAS ($\frac{65}{24}$ ; `1 + 1e-20 == 1.0`) | — | — |
| listes-python | 3 QCM, calcul, critique, vrai-faux, cartes | RAS | — | — |
| scratch-college | `scratch-college-calcul-1` | **niveau** : programme de calcul de collège ($r = 3x$) | Ajout : le même script donne $370\,370\,368$ pour $x = 123\,456\,789$ (arrondi de $x^2 > 2^{53}$ en double précision ; exact en Python avec un `int`), résultats vérifiés en Python ; `variables-affectation` en seconde notion ; titre, difficulté 2 | `exercices/algorithmique/scratch-college-calcul-1.md` |
| scratch-college | 3 QCM, critique, analyse de production, cartes | RAS | — | — |
| tableur | 3 QCM, calcul, critique, vrai-faux, cartes | RAS ($1{,}05^{10}$, $1{,}03^{10}$ ; arrondi à 6 pour $n = 53$ vérifié). Référence « écrit 2 bac+5 2026, partie 2 B » non vérifiée | — | — |

### Étape « Variables aléatoires finies »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| variables-aleatoires-finies | `variables-aleatoires-finies-calcul-1` | **niveau** : loi d'un écart de deux dés (exercice de première) | Ajout : loi et espérance du maximum par la fonction de répartition ($\frac{2k-1}{36}$, $\frac{161}{36}$) ; titre, difficulté 2 | `exercices/probabilites-statistiques/variables-aleatoires-finies-calcul-1.md` |
| variables-aleatoires-finies | 3 QCM, critique, vrai-faux, cartes | RAS | — | — |
| esperance | `esperance-calcul-1` | **niveau** : espérance d'un gain à trois valeurs | Ajout : stratégie de relance optimale, par les probabilités totales ($\frac{11}{4}$) ; `utilise: [probabilites-totales]` ; titre, difficulté 2 | `exercices/probabilites-statistiques/esperance-calcul-1.md` |
| esperance | 3 QCM, démonstration, vrai-faux, cartes | RAS (la carte `equitable` cite la loi des grands nombres comme interprétation, sans s'en servir) | — | — |
| variance-ecart-type | `variance-ecart-type-calcul-1` | **niveau** : König-Huygens sur une loi à trois valeurs | Ajout : $E((X-c)^2) = V(X) + (E(X)-c)^2$ et majoration $V(X) \leq \frac{(M-m)^2}{4}$, cas d'égalité ; titre, difficulté 2 | `exercices/probabilites-statistiques/variance-ecart-type-calcul-1.md` |
| variance-ecart-type | 3 QCM, critique, démonstration, cartes | RAS | — | — |
| loi-uniforme-discrete | `loi-uniforme-discrete-calcul-1` | **niveau** : application directe des formules | Ajout : loi du reste modulo 3 d'une variable uniforme sur $\llbracket 1,n\rrbracket$, uniforme si et seulement si $3 \mid n$ ; titre, difficulté 2 | `exercices/probabilites-statistiques/loi-uniforme-discrete-calcul-1.md` |
| loi-uniforme-discrete | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| loi-binomiale | 3 QCM, calcul, critique, démonstration, cartes | RAS ($\frac{109}{262\,144}$, $\frac{21}{1292}$ vérifiés ; la loi géométrique n'apparaît que dans l'explication d'un distracteur de `qcm-2`) | — | — |
| variables-independantes | 2 QCM, calcul, contre-exemple, démonstration, vrai-faux, cartes | RAS ($\frac{43}{6}$, contre-exemple deux à deux vérifié ; `covariance` est hors parcours) | — | — |

### Étape « Géométrie dans l'espace et transformations »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| droites-plans-espace | `droites-plans-espace-calcul-1`, `droites-plans-espace-demo-1` | **ordre** : se servent du déterminant $3\times 3$ et de la formule de Grassmann (étapes antérieures, mais non déclarées) | `utilise: [determinant]` et `utilise: [formule-grassmann]` | `exercices/geometrie/droites-plans-espace-calcul-1.md`, `exercices/geometrie/droites-plans-espace-demo-1.md` |
| droites-plans-espace | 2 QCM, vrai-faux, cartes | RAS | — | — |
| representations-parametriques-espace | `representations-parametriques-espace-calcul-1` | **niveau** : intersection droite-plan de terminale | Ajout : droites non coplanaires, perpendiculaire commune et distance $\frac{\sqrt3}{3}$ avec preuve de la minimalité ; `utilise: [produit-scalaire-espace]` (même étape) ; titre, difficulté 2 | `exercices/geometrie/representations-parametriques-espace-calcul-1.md` |
| representations-parametriques-espace | 2 QCM, critique, vrai-faux, cartes | RAS | — | — |
| produit-scalaire-espace | `produit-scalaire-espace-calcul-1` | **niveau** : application de la formule de distance | Ajout : démonstration de la formule et de la minimalité du projeté ; titre, difficulté 2 | `exercices/geometrie/produit-scalaire-espace-calcul-1.md` |
| produit-scalaire-espace | 2 QCM, démonstration, vrai-faux, cartes | RAS ($H\left(-\frac59, \frac{25}{9}, \frac{13}{9}\right)$ vérifié) | — | — |
| transformations-du-plan | `transformations-du-plan-calcul-1` | **niveau** : image d'un point par un quart de tour | Ajout : rotation de centre quelconque et composée avec une translation (rotation de centre $(0,3)$) ; titre, difficulté 2 | `exercices/geometrie/transformations-du-plan-calcul-1.md` |
| transformations-du-plan | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| frises-pavages | `frises-pavages-calcul-1` | **niveau** : angle d'un dodécagone (collège) | Ajout : les dix triplets $(p,q,r)$ avec $\frac1p+\frac1q+\frac1r=\frac12$, et ceux qui donnent un pavage ; titre, difficulté 2 | `exercices/geometrie/frises-pavages-calcul-1.md` |
| frises-pavages | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| constructions-geometriques | `constructions-geometriques-calcul-1` | **niveau** : Pythagore $5$-$12$-$13$ | Ajout : puissance d'un point par rapport à un cercle ; `utilise: [produit-scalaire-plan]` ; titre, difficulté 2 | `exercices/geometrie/constructions-geometriques-calcul-1.md` |
| constructions-geometriques | 2 QCM, critique, démonstration, cartes | RAS ($8x^3-6x-1$ pour $\cos 20°$ vérifié). La fiche s'appuie sur `droites-remarquables-triangle` et `angle-inscrit-angle-au-centre` (géométrie du collège) | — | — |
| complexes-geometrie | `complexes-geometrie-calcul-1` | **niveau** : image d'un point par une rotation | Ajout : composée avec la réflexion d'axe $(Ox)$, sans point fixe, de carré une translation (symétrie glissée, lien vers `isometries-affines-plan`) ; titre, difficulté 2 | `exercices/geometrie/complexes-geometrie-calcul-1.md` |
| complexes-geometrie | 2 QCM, critique, démonstration, cartes | RAS | — | — |

### Étape « Statistique descriptive et échantillonnage »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| statistique-position | `statistique-position-calcul-1` | **niveau** : moyenne pondérée de troisième | Ajout : la médiane minimise $t\mapsto\sum\lvert y_k-t\rvert$ (preuve par appariement des extrêmes), application à la boîte aux lettres ; titre, difficulté 2 | `exercices/probabilites-statistiques/statistique-position-calcul-1.md` |
| statistique-position | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| statistique-dispersion | toutes | RAS | — | — |
| representations-donnees | toutes | RAS | — | — |
| series-deux-variables | `series-deux-variables-calcul-1` | **niveau** : calcul direct de $r$ | Ajout : un point aberrant $(4,t)$, $r(t)=0$ pour $t=\frac43$, limite $\frac{\sqrt{15}}{5}$ ; titre | `exercices/probabilites-statistiques/series-deux-variables-calcul-1.md` |
| series-deux-variables | 2 QCM, démonstration, vrai-faux, cartes | RAS | — | — |
| moindres-carres | `moindres-carres-calcul-1` | **niveau** : calcul direct de la droite | Ajout : droite de $x$ en $y$ et $\hat a\hat a'=r^2$ ($r^2=\frac{121}{130}$) ; titre | `exercices/probabilites-statistiques/moindres-carres-calcul-1.md` |
| moindres-carres | `moindres-carres-qcm-1` | **rédaction** : « c'est le minimum » pour un coefficient | « c'est la valeur de $a$ qui réalise le minimum » | `qcm/probabilites-statistiques/moindres-carres-qcm-1.md` |
| moindres-carres | QCM 2, critique, démonstration, vrai-faux, cartes | RAS | — | — |
| echantillonnage | `echantillonnage-critique-1` | **ordre** : se sert de Bienaymé-Tchebychev, présentée à l'étape « lois discrètes et à densité » | Rattachée à `inegalite-bienayme-tchebychev` (notion principale), `echantillonnage` en seconde notion ; probabilité binomiale exacte $\approx 1\,\%$ vérifiée | `exercices/probabilites-statistiques/echantillonnage-critique-1.md` |
| echantillonnage | `echantillonnage-calcul-1` | **niveau** : résolution de $\frac{\sqrt5}{\sqrt n}\leq 0{,}02$ | Ajout : avec $p\leq 0{,}1$ connu, majoration de $p(1-p)$ et $n=4\,500$ suffit (inégalité admise dans l'énoncé) ; titre, difficulté 2 | `exercices/probabilites-statistiques/echantillonnage-calcul-1.md` |
| echantillonnage | 2 QCM, vrai-faux, cartes | RAS. La fiche énonce l'intervalle de Bienaymé-Tchebychev, connu du lycée mais présenté plus loin dans le chemin : à garder en tête si l'ordre des étapes change | — | — |

### Étape « Algorithmes numériques et simulation »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| algorithmes-suites | `algorithmes-suites-calcul-1` | **niveau** : trace d'une boucle de six passages | Ajout : version récursive, nombre d'appels $C(n) = 2F_n - 1$ ($C(30) = 1\,664\,079$) ; fiche complétée par un paragraphe « Version récursive » ; titre, difficulté 2 | `exercices/algorithmique/algorithmes-suites-calcul-1.md`, `notions/algorithmique/algorithmes-suites.md` |
| algorithmes-suites | 3 QCM, critique, démonstration, vrai-faux, cartes | RAS. Références « rapport du jury 2025 p. 31 » (Héron) et « rapport bac+5 2026 p. 35 » non vérifiées | — | — |
| dichotomie | `dichotomie-calcul-1` | **niveau** : trois étapes à la main | Ajout : version à une évaluation de $f$ par passage, invariant, 23 évaluations au lieu de 44 ; titre | `exercices/algorithmique/dichotomie-calcul-1.md` |
| dichotomie | 3 QCM, contre-exemple, démonstration, cartes | RAS | — | — |
| methode-de-newton | `methode-de-newton-calcul-1` | **niveau** : calcul de fractions | Ajout : les itérés de Héron vérifient $p^2 - 2q^2 = 1$, irréductibilité, $x_n - \sqrt2 = \frac{1}{q_n^2(x_n + \sqrt2)}$ ; titre | `exercices/algorithmique/methode-de-newton-calcul-1.md` |
| methode-de-newton | 3 QCM, critique, démonstration, cartes | RAS (minimum $\approx 0{,}91$ et racine $\approx -1{,}77$ vérifiés). Référence « écrit 2 bac+5 2025 » (Héron-Newton) non vérifiée | — | — |
| methode-euler | `methode-euler-calcul-1` | **niveau** : suite géométrique de première | Ajout : $e - \left(1 + \frac1n\right)^n \sim \frac{e}{2n}$ par développement limité, ordre 1 ; `utilise: [developpements-limites]` (étape antérieure) ; titre, difficulté 2 | `exercices/algorithmique/methode-euler-calcul-1.md` |
| methode-euler | 3 QCM, critique, démonstration, cartes | RAS | — | — |
| algorithmes-arithmetiques | `algorithmes-arithmetiques-calcul-1` | **niveau** : compter des tests | Ajout : plus petit diviseur premier et décomposition en facteurs premiers (terminaison, invariant, ordre croissant) ; `utilise: [decomposition-facteurs-premiers]` ; titre, difficulté 2 | `exercices/algorithmique/algorithmes-arithmetiques-calcul-1.md` |
| algorithmes-arithmetiques | fiche | **rédaction** : « (et eux seulement) » ambigu | « qui sont les seuls entiers composés mal classés » | `notions/algorithmique/algorithmes-arithmetiques.md` |
| algorithmes-arithmetiques | 3 QCM, critique, démonstration, cartes | RAS | — | — |
| simulation-aleatoire | `simulation-aleatoire-critique-1` | **exactitude** : le repère « 95 % dans $p \pm \frac{1}{\sqrt n}$ » est appliqué à $p = \frac16$, hors de son domaine (probabilité réelle $\approx 0{,}99$) | Argument refait avec l'écart-type $\approx 0{,}012$ ; le repère de seconde est cité comme prudent | `exercices/algorithmique/simulation-aleatoire-critique-1.md` |
| simulation-aleatoire | `simulation-aleatoire-calcul-1` | **niveau** : dénombrement de deux dés | Ajout : simuler deux dés avec un seul `randint(0, 35)` (bijection de la division euclidienne) ; titre, difficulté 2 | `exercices/algorithmique/simulation-aleatoire-calcul-1.md` |
| simulation-aleatoire | 3 QCM, vrai-faux, cartes | RAS. La fiche cite `loi-grands-nombres`, présentée à l'étape suivante (simple lien, aucune activité ne s'en sert) | — | — |
| graphes-parcours | `graphes-parcours-calcul-1` | **niveau** : application du théorème d'Euler | Ajout : démonstration de la condition nécessaire sur les degrés ; titre | `exercices/algorithmique/graphes-parcours-calcul-1.md` |
| graphes-parcours | 3 QCM, critique, démonstration, cartes | RAS | — | — |

### Étape « Lois discrètes, lois à densité, grands nombres »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| variables-discretes | toutes (calcul, contre-exemple, vrai-faux, 2 QCM, cartes) | RAS ($P(X=k)=\frac{2k+1}{k^2(k+1)^2}$ et équivalents vérifiés) | — | — |
| loi-geometrique | toutes (calcul, démonstration, vrai-faux, 3 QCM, cartes) | RAS ($\frac{1-p}{2-p}$ vérifié) | — | — |
| loi-de-poisson | toutes (calcul, démonstration, vrai-faux, 2 QCM, cartes) | RAS ($8{,}5\,e^{-3}\approx 0{,}423$, $0{,}98^{100}\approx 0{,}133$ vérifiés) | — | — |
| inegalite-bienayme-tchebychev | `inegalite-bienayme-tchebychev-calcul-1` | **niveau** : application directe de l'inégalité | Ajout : majoration unilatérale par Markov appliquée à $(X-50+t)^2$, optimisation en $t$, $P(X\geq 60)\leq\frac15$ (Cantelli) ; titre, difficulté 2 | `exercices/probabilites-statistiques/inegalite-bienayme-tchebychev-calcul-1.md` |
| inegalite-bienayme-tchebychev | `echantillonnage-critique-1` (rattachée ici depuis l'étape Statistiques) | RAS | — | — |
| inegalite-bienayme-tchebychev | contre-exemple, démonstration, 2 QCM, cartes | RAS ($P(\lvert X-50\rvert\geq 10)\approx 0{,}057$ vérifié) | — | — |
| loi-grands-nombres | `loi-grands-nombres-calcul-1` | **niveau** : calcul de terminale | Ajout : les six faces simultanément, majoration d'une réunion, $n=166\,667$ ; titre | `exercices/probabilites-statistiques/loi-grands-nombres-calcul-1.md` |
| loi-grands-nombres | critique, vrai-faux, 2 QCM, cartes | RAS | — | — |
| variables-a-densite | `variables-a-densite-calcul-1` | **niveau** : intégrales de polynômes | Ajout : loi de $-\ln X$, qui suit $\mathcal{E}(3)$ ; `utilise: [loi-exponentielle]` (même étape) ; titre, difficulté 2 | `exercices/probabilites-statistiques/variables-a-densite-calcul-1.md` |
| variables-a-densite | contre-exemple, vrai-faux, 2 QCM, cartes | RAS | — | — |
| loi-uniforme-continue | `loi-uniforme-continue-calcul-1` | **niveau** : longueur d'intervalle | Ajout : fonction de répartition et densité de $X^2$ (deux morceaux, densité non bornée), $E(X^2)$ retrouvée ; titre, difficulté 2 | `exercices/probabilites-statistiques/loi-uniforme-continue-calcul-1.md` |
| loi-uniforme-continue | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| loi-exponentielle | `loi-exponentielle-vf-1` | **exactitude** : « $P(M\leq t)\leq P(X\leq t)$ » pour le minimum $M$, alors que $(M\leq t)$ est une réunion | $P(M\leq t)\leq P(X\leq t)+P(Y\leq t)=0$ | `exercices/probabilites-statistiques/loi-exponentielle-vf-1.md` |
| loi-exponentielle | `loi-exponentielle-calcul-1` | **niveau** : résolution de $e^{-\lambda m}=\frac12$ | Ajout : simulation par inversion, et pourquoi `1 - random()` ; `utilise: [loi-uniforme-continue, simulation-aleatoire]` ; titre, difficulté 2 | `exercices/probabilites-statistiques/loi-exponentielle-calcul-1.md` |
| loi-exponentielle | démonstration, 2 QCM, cartes | RAS | — | — |

### Étape « Espaces euclidiens »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| produit-scalaire-abstrait | `produit-scalaire-abstrait-calcul-1` | **niveau** : trois intégrales de polynômes | Ajout : matrice de Gram de $(1,X,X^2)$ (matrice de Hilbert), inversibilité par le caractère défini, calcul matriciel d'un produit scalaire ; titre, difficulté 2 | `exercices/geometrie/produit-scalaire-abstrait-calcul-1.md` |
| produit-scalaire-abstrait | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| cauchy-schwarz | toutes (calcul, critique, démonstration, 2 QCM, cartes) | RAS (contre-exemple $\frac16>\frac{1}{16}$ vérifié) | — | — |
| bases-orthonormees | `bases-orthonormees-calcul-1` | **niveau** : coordonnées dans une base donnée | Ajout : Gram-Schmidt sur $\mathbb{R}_2[X]$ pour $\int_{-1}^1PQ$ (polynômes de Legendre) ; titre, difficulté 2 | `exercices/geometrie/bases-orthonormees-calcul-1.md` |
| bases-orthonormees | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| projections-orthogonales | `projections-orthogonales-calcul-1` | **niveau** : projection sur une droite de fonctions | Ajout : projection de $t^2$ sur les fonctions affines, $t-\frac16$, distance $\frac{1}{6\sqrt5}$, lien avec les moindres carrés ; titre | `exercices/geometrie/projections-orthogonales-calcul-1.md` |
| projections-orthogonales | critique, démonstration, 2 QCM, cartes | RAS | — | — |
| orientation-produit-vectoriel | `orientation-produit-vectoriel-calcul-1` | **niveau** : un produit vectoriel | Ajout : volume du tétraèdre par le produit mixte, distance de $O$ au plan, vérifiée par l'équation ; `utilise: [produit-scalaire-espace]` ; titre | `exercices/geometrie/orientation-produit-vectoriel-calcul-1.md` |
| orientation-produit-vectoriel | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |

### Étape « Isométries, similitudes, géométrie affine »

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| isometries-vectorielles | `isometries-vectorielles-calcul-1` | **niveau** : compléter une matrice $2\times 2$ | Ajout : compléter une matrice de $O_3(\mathbb{R})$ par $\pm C_1\wedge C_2$, rotation ou réflexion selon le signe ; `utilise: [orientation-produit-vectoriel]` ; titre, difficulté 2 | `exercices/geometrie/isometries-vectorielles-calcul-1.md` |
| isometries-vectorielles | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| isometries-plan | toutes (calcul, démonstration, vrai-faux, 2 QCM, cartes) | RAS | — | — |
| isometries-espace | toutes (calcul, critique, vrai-faux, 2 QCM, cartes) | RAS (matrice d'angle $\frac\pi3$ et déterminant vérifiés) | — | — |
| isometries-affines-plan | `isometries-affines-plan-calcul-1` | **niveau** : point fixe de $z\mapsto iz+2$ | Ajout : décomposition $f=s_{\mathcal{D}'}\circ s_{\mathcal{D}}$ avec $\mathcal{D}:y=1$, $\mathcal{D}':y=x$, vérifiée en complexes ; titre, difficulté 2 | `exercices/geometrie/isometries-affines-plan-calcul-1.md` |
| isometries-affines-plan | contre-exemple, démonstration, 2 QCM, cartes | RAS | — | — |
| similitudes | `similitudes-calcul-1` | **niveau** : similitude directe de terminale | Ajout : la similitude indirecte associée, son centre $-\frac{1+2i}{3}$ et sa décomposition homothétie-réflexion ; titre | `exercices/geometrie/similitudes-calcul-1.md` |
| similitudes | critique, vrai-faux, 2 QCM, cartes | RAS | — | — |
| groupes-isometries-figures | toutes (calcul, démonstration, vrai-faux, 2 QCM, cartes) | RAS | — | — |

### Étape « Calcul : fractions, puissances, proportionnalité »

Étape de rappel du collège et du lycée : les QCM et vrai-faux rapides restent au niveau du vrai-faux de l'épreuve 1 ; les critiques de raisonnement d'élève (modèle additif, taux qui s'ajoutent, division par une expression nulle) ont un angle didactique et sont gardées telles quelles. Seuls les exercices de calcul pur, de niveau collège, sont prolongés. Cette étape étant la première du parcours bac+5, aucun `utilise:` n'y renvoie à une notion plus tardive ; les outils de lycée (binôme, $1+t\le \mathrm{e}^t$) n'ont pas à être déclarés.

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| nombres-relatifs | toutes (démonstration, production, vrai-faux, QCM, cartes) | RAS | — | — |
| fractions-et-rationnels | `fractions-et-rationnels-calcul-1` | **niveau** : calcul fractionnaire de collège ($A=-\frac16$) | Ajout : développement périodique $0{,}2\overline{36}=\frac{13}{55}$ et preuve qu'il n'est pas décimal (facteur $11$), critère $q=2^a5^b$ ; titre, difficulté 2 | `exercices/nombres-ensembles/fractions-et-rationnels-calcul-1.md` |
| fractions-et-rationnels | autres activités, cartes | RAS | — | — |
| puissances-racines-carrees | `puissances-racines-carrees-calcul-1` | **niveau** : quotient de puissances de $3$ | Ajout : $2^{100}$ a $31$ chiffres, encadrement sans calculatrice par $1024\le 10^3(1+\frac1{40})$ et $1+t\le\mathrm{e}^t$ ; titre, difficulté 2 | `exercices/nombres-ensembles/puissances-racines-carrees-calcul-1.md` |
| puissances-racines-carrees | `puissances-racines-carrees-calcul-2` | **niveau** : rendre un dénominateur rationnel | Ajout : $(2+\sqrt3)^n+(2-\sqrt3)^n\in\mathbb N$ (binôme ou récurrence), d'où $\lfloor(2+\sqrt3)^4\rfloor=193$ ; titre, difficulté 2 | `exercices/nombres-ensembles/puissances-racines-carrees-calcul-2.md` |
| puissances-racines-carrees | autres activités, cartes | RAS | — | — |
| calcul-litteral | toutes (critique, démonstration, vrai-faux, 3 QCM, cartes) | RAS | — | — |
| proportionnalite | toutes (calcul à trois procédures, critique, vrai-faux, 2 QCM, cartes) | RAS (angle didactique) | — | — |
| pourcentages-taux-evolution | `pourcentages-taux-evolution-calcul-1` | **niveau** : composition de deux évolutions (seconde) | Ajout : taux moyen $\sqrt{0{,}9}-1\approx-5{,}1$ % contre moyenne des taux $-2{,}5$ %, preuve $t_m\le\frac{t_1+t_2}2$ par l'inégalité arithmético-géométrique ; titre, difficulté 2 | `exercices/nombres-ensembles/pourcentages-taux-evolution-calcul-1.md` |
| pourcentages-taux-evolution | critique, vrai-faux, 2 QCM, cartes | RAS | — | — |
| valeur-absolue-intervalles | toutes (calcul, démonstration, vrai-faux, 3 QCM, cartes) | RAS | — | — |

### Étape « Géométrie du collège »

Même principe que pour le calcul : les démonstrations, contre-exemples, critiques et QCM gardent leur niveau (ils travaillent la preuve et les hypothèses) ; les exercices de calcul qui se réduisaient à une application directe de collège sont prolongés par une question de niveau concours, avec les seuls outils du lycée ou des étapes précédentes.

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| angles-paralleles-triangle | `angles-paralleles-triangle-calcul-1` | **niveau** : angle de l'octogone régulier | Ajout : pavage autour d'un sommet par des polygones réguliers identiques, $k=2+\frac4{n-2}$, donc $n\in\{3,4,6\}$ ; titre, difficulté 2 | `exercices/geometrie/angles-paralleles-triangle-calcul-1.md` |
| angles-paralleles-triangle | démonstration, vrai-faux, 2 QCM, cartes | RAS (postulat d'Euclide et théorème de Legendre vérifiés) | — | — |
| theoreme-thales | `theoreme-thales-calcul-1` | **niveau** : Thalès papillon | Ajout : dans le trapèze $BCMN$, la parallèle aux bases par le point d'intersection des diagonales a pour longueur la moyenne harmonique $\frac{2bm}{b+m}$ ($=6$) et ce point en est le milieu ; titre, difficulté 2 | `exercices/geometrie/theoreme-thales-calcul-1.md` |
| theoreme-thales | contre-exemple, démonstration, 2 QCM, cartes | RAS | — | — |
| theoreme-pythagore | `theoreme-pythagore-calcul-1` | **niveau** : diagonale d'un pavé $3\times4\times12$ | Ajout : la famille $(n,n+1,n(n+1))$ de diagonale $n^2+n+1$, et aucun pavé à dimensions impaires n'a de diagonale entière (restes modulo $4$) ; `utilise: [calcul-litteral, divisibilite-division-euclidienne]` ; titre, difficulté 2 | `exercices/geometrie/theoreme-pythagore-calcul-1.md` |
| theoreme-pythagore | critique, démonstration, 2 QCM, cartes | RAS | — | — |
| trigonometrie-triangle-rectangle | `trigonometrie-triangle-rectangle-calcul-1` | **niveau** : hauteur d'un arbre | Ajout : $\tan 15°=2-\sqrt3$ par le triangle isocèle et l'angle extérieur ; `utilise: [angles-paralleles-triangle]` ; titre, difficulté 2 | `exercices/geometrie/trigonometrie-triangle-rectangle-calcul-1.md` |
| trigonometrie-triangle-rectangle | critique, démonstration, 2 QCM, cartes | RAS ($\cos 60\ \text{rad}\approx-0{,}952$ vérifié) | — | — |
| droites-remarquables-triangle | `droites-remarquables-triangle-calcul-1` | **niveau** : orthocentre en coordonnées (lycée) | Ajout : $O$, $G$, vérification de $\overrightarrow{OH}=3\overrightarrow{OG}$ et preuve générale de $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ ; titre | `exercices/geometrie/droites-remarquables-triangle-calcul-1.md` |
| droites-remarquables-triangle | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| angle-inscrit-angle-au-centre | `angle-inscrit-angle-au-centre-calcul-1` | **niveau** : application directe ; renvoi à une loi des sinus non établie | Ajout : preuve de $BC=2R\sin\widehat A$ (aigu, droit, obtus) et loi des sinus ; titre | `exercices/geometrie/angle-inscrit-angle-au-centre-calcul-1.md` |
| angle-inscrit-angle-au-centre | contre-exemple, démonstration, 2 QCM, cartes | RAS (cercle de centre $(0,\frac34)$ vérifié) | — | — |
| perimetres-aires-volumes | `perimetres-aires-volumes-calcul-1` | **niveau** : boule inscrite dans un cube | Ajout : volume de la boule par le principe de Cavalieri (demi-boule et cylindre évidé d'un cône) ; `utilise: [solides-espace]` ; titre, difficulté 2 | `exercices/geometrie/perimetres-aires-volumes-calcul-1.md` |
| perimetres-aires-volumes | démonstration, vrai-faux, 2 QCM, cartes | RAS | — | — |
| solides-espace | `solides-espace-calcul-1` | **niveau** : section d'une boule | Ajout : section d'un cube par le plan médiateur d'une grande diagonale, hexagone régulier d'aire $\frac{3\sqrt3}4a^2$ ; titre, difficulté 2 | `exercices/geometrie/solides-espace-calcul-1.md` |
| solides-espace | contre-exemple, vrai-faux, 2 QCM, cartes | RAS | — | — |

### Notions hors du chemin écrit 1 (parcours bac+3)

`ensembles-denombrables`, `covariance`, `espaces-probabilises-generaux`, `barycentres` et `applications-affines` ne figurent que dans le parcours bac+3 ; elles ont été relues après les autres, avec le test d'ordre de ce parcours.

| Notion | Activité | Problème | Décision | Fichier modifié |
|---|---|---|---|---|
| ensembles-denombrables | `ensembles-denombrables-vf-1` | **exactitude** : « les parties infinies de $\mathbb N$ ne sont pas dénombrables » (chacune l'est ; c'est leur **ensemble** qui ne l'est pas) | Phrase corrigée, avec la justification par la réunion | `exercices/nombres-ensembles/ensembles-denombrables-vf-1.md` |
| ensembles-denombrables | contre-exemple, démonstration, 3 QCM, cartes | RAS | — | — |
| covariance | toutes (calcul, démonstration, vrai-faux, 2 QCM, cartes) | RAS ($-\frac3{50}$, $\frac9{25}$, $\frac89$ vérifiés) | — | — |
| espaces-probabilises-generaux | `espaces-probabilises-generaux-calcul-1` | **ordre** (bac+3) : `loi-geometrique` en notion secondaire, étape postérieure ; l'exercice recalcule $P(T_k)$ par indépendance sans utiliser la loi géométrique | `loi-geometrique` retirée de `notions` | `exercices/probabilites-statistiques/espaces-probabilises-generaux-calcul-1.md` |
| espaces-probabilises-generaux | démonstration, vrai-faux, 3 QCM, cartes | RAS | — | — |
| barycentres | `barycentres-calcul-1` | **niveau** : coordonnées d'un barycentre (lycée) | Ajout : relation de Leibniz démontrée, ligne de niveau $2MA^2+3MB^2-MC^2=19$, cercle de centre $G$ et de rayon $3$ ; titre, difficulté 2 | `exercices/geometrie/barycentres-calcul-1.md` |
| barycentres | critique, démonstration, 2 QCM, cartes | RAS | — | — |
| applications-affines | toutes (calcul, démonstration, vrai-faux, 2 QCM, cartes) | RAS (point fixe $(4,-3)$ vérifié) | — | — |

## Cas relevés dans les autres domaines (non corrigés)

Signalés par `ordre.test.ts`, hors du périmètre de cette relecture :

- `algebre-lineaire` : `base-incomplete-demo-1` et `transposition-demo-1` (s'appuient sur `somme-directe`), `transposition-demo-2` (`rang-matrice`).
- `analyse` : `edo-variables-separables-critique-1` (`primitives-fractions-rationnelles`).
- `arithmetique-algebre` : `anneaux-corps-vf-1` (`anneaux-z-nz`), `criteres-divisibilite-demo-1` (`congruences`), `groupe-racines-unite-calcul-1` (`relations-coefficients-racines`), `decomposition-facteurs-premiers-qcm-2` (`pgcd-ppcm`).
- `didactique` : `analyser-production-eleve-prod-5` et `prod-6`, `concevoir-sequence-prod-1`, `lecon-plan-lecon-2` (`dichotomie`), `mises-en-situation-entretien-1` et `entretien-5`, `oral-exercice-notion-oral-1` (`theoreme-bezout`, `lemme-de-gauss`, `algorithme-euclide`, bac+3), `oral-exercice-notion-oral-2` (`theoreme-valeurs-intermediaires`, `dichotomie`, bac+3). Pour la didactique, la question est plutôt la place des étapes de didactique dans le parcours.

## Cas ouverts

- **Références officielles non vérifiées** (les PDF ne sont pas dans le dépôt) : « item 28 vrai-faux 2025 » (`instructions-conditionnelles`), « rapport du jury bac+5 2026 p. 35 » (`boucles`, `algorithmes-suites`), « écrit 2 bac+5 2026 partie 2 B » (`tableur`), « écrit 1 bac+5 2026 q23 g » (`fonctions-python`), « rapport du jury 2025 p. 31 » (Héron, `algorithmes-suites`), « écrit 2 bac+5 2025 » (`methode-de-newton`), « rapport du jury bac+3 2026 » (somme de fractions, `fractions-et-rationnels`), vrai-faux n° 1 et n° 2 de l'épreuve 1 bac+5 2026 (`valeur-absolue-intervalles`, `pourcentages-taux-evolution`). À contrôler sur `sources-officielles/`.
- **Fiches qui renvoient à une notion plus tardive** (le test ne lit pas les fiches) : `echantillonnage` énonce Bienaymé-Tchebychev, `simulation-aleatoire` cite la loi des grands nombres ; `relations-metriques-triangle`, `constructions-geometriques` et `produit-scalaire-plan` s'appuient sur des notions de `geometrie-college`, placée plus tard dans le chemin écrit 1 que dans le parcours. Si l'ordre « chemin écrit 1 » devient l'ordre du parcours, il faudra déplacer `calcul-numerique` et `geometrie-college` dans `contenus/parcours/`, ce qui n'a pas été fait ici.
- **Étapes de rappel** (`calcul-numerique`, `geometrie-college`) : les QCM et vrai-faux rapides de difficulté 1 ont été gardés, car ils correspondent au format du vrai-faux de l'épreuve 1 ; à rediscuter si l'on veut que toute activité soit de niveau concours.

