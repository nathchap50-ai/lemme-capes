# Relecture du domaine analyse

Relecture menée en décembre 2026 (session de relecture « analyse »), après le premier test de l'app par une candidate bac+5. Tout reste `origine: lemme`, `relecture: a-relire` : cette relecture est faite par IA et ne remplace pas celle d'un humain.

Périmètre : `contenus/{notions,cartes,qcm,exercices}/analyse/` et `contenus/confusions/analyse.yaml`.

Ordre de référence : le **chemin écrit 1**, c'est-à-dire les étapes de `contenus/parcours/capes-ext-bac5-2027.yaml` dans l'ordre, sans les étapes de domaine `didactique`. Les notions qui ne figurent que dans le parcours bac+3 sont relues à la fin, avec l'ordre de `capes-ext-bac3-2027.yaml`.

## Critères

1. **Lien avec le cours.** L'activité n'utilise que ce que sa fiche définit, des notions antérieures du chemin, ou des bases du collège et du lycée. Une notion antérieure utilisée de façon non évidente est déclarée dans le champ `utilise:`. Une dépendance à une notion postérieure est corrigée.
2. **Exactitude.** Hypothèses complètes, corrigé juste, contre-exemples vérifiés, cohérence entre `reponse`, `ligne_fautive`, cases `[x]` et corrigé.
3. **Niveau.** Candidat bac+5 ; pas de calcul de lycée déguisé ; `difficulte` cohérente.
4. **Titre** fidèle au contenu.

Corrections, par ordre de préférence : rattacher l'activité à la bonne notion (`notions:`), compléter la fiche, réécrire l'énoncé ou le corrigé. Aucun fichier, `id` ni ancre de carte n'a été renommé.

Convention : les savoirs de terminale (fonctions exponentielle et logarithme, dérivation, limites usuelles, trigonométrie) sont tenus pour des bases du lycée, même quand la fiche correspondante vient plus loin dans le chemin ; ils ne sont alors pas signalés comme un problème d'ordre.

## Décompte

**Relu** : 83 fiches, 654 cartes (83 fichiers), 235 QCM, 266 exercices (60 calculs, 50 démonstrations, 48 vrai-faux, 44 questions d'annales, 37 critiques, 27 contre-exemples) et les 119 confusions de `analyse.yaml`.

**Modifié** : 109 fichiers, soit 78 exercices, 8 QCM, 15 fiches, 7 fichiers de cartes et le fichier des confusions. Aucun fichier, `id` ni ancre n'a été renommé, et aucun contenu n'a été supprimé.

**Lignes des tableaux** : une ligne compte pour chacun de ses types.

| Type | Lignes |
|---|---|
| niveau | 56 |
| ordre | 39 |
| fiche | 5 |
| rattachement | 3 (dont 1 pour les confusions) |
| exactitude | 2 (explications de confusions) |
| titre | 0 (un titre n'a changé qu'avec la réécriture de son activité) |

**Problèmes fréquents**

1. **Exemple déjà vu ailleurs** (presque toutes les lignes « niveau ») : beaucoup d'exercices reprenaient l'exemple de la fiche, d'une carte ou d'un QCM, ou se réduisaient à un calcul de lycée. Ils ont été réécrits au niveau du concours, avec un nouvel exemple vérifié numériquement. Les QCM de rappel et les questions d'annales ont été gardés.
2. **Outil d'une notion postérieure** (lignes « ordre ») : équivalents, $o$ et développements limités avant l'étape « Analyse asymptotique » ; $\arctan$ avant sa fiche ; règle de d'Alembert ou comparaison série-intégrale avant les séries. L'argument a été remplacé par un argument disponible à cet endroit du chemin, ou la notion a été déclarée dans `utilise:` quand elle était antérieure.
3. **Fiche incomplète** (lignes « fiche ») : un résultat utilisé par plusieurs activités manquait à la fiche, par exemple la composée d'une fonction avec une suite ou les fonctions additives. Il a été ajouté.

**Cas ouverts** (décision qui touche le parcours ou plusieurs domaines, laissée à un humain)

- **Séries alternées** : la notion `series-alternees` n'existe que dans le parcours bac+3. Plusieurs fiches et activités de la voie bac+5 s'en servent pourtant (étape « Séries numériques »).
- **Théorème de Heine** : la fiche `continuite-uniforme` n'est que dans le parcours bac+3, alors que l'intégrale du parcours bac+5 s'appuie sur ce théorème (étape « Intégration »).
- **Courbes paramétrées** : la classification des points par $p$ et $q$ demande Taylor-Young, qui vient plus loin dans le chemin.
- **Fiche `continuite-uniforme`** : elle cite `[[accroissements-finis]]`, qui vient après elle dans le parcours bac+3.
- **Questions d'annales en double** : $H_n - \ln n$ (`comparaison-serie-integrale-annale-1` et `equivalents-usuels-annale-1`), la question 14 du vrai-faux de 2025 (`continuite-annale-1` et `derivabilite-annale-1`) et la question 10 du vrai-faux bac+5 de 2026 (`fonctions-generalites-annale-1` et `operations-derivees-annale-1`). Ils sont conservés, car ils éclairent la question différemment ; fusionner ou supprimer est une décision éditoriale.
- **Petits écarts d'ordre laissés en place** : la carte `continuite--carre-un` utilise le TVI, la fiche `rolle` évoque le Rolle itéré et `taylor-reste-integral-annale-1` cite le rapport du jury sur les séries entières.
- **Confusions en double** : `puissance-variable-derivee` et `derivee-exposant-variable` ne sont pas fusionnées.

## Détail par notion

Colonnes : **Type** = ordre, exactitude, niveau, titre, rattachement (`utilise` ajouté, sans autre changement), fiche (fiche complétée ou corrigée).

### Étape « Suites et limites »

#### suites-generalites
Rien à corriger. Fiche, 8 cartes, 3 QCM, 3 exercices justes et dans l'ordre.

#### suites-arithmetiques-geometriques
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/suites-arithmetiques-geometriques-annale-1.md` | ordre | Déclarait `limite-suite` (postérieure) ; l'exercice porte sur la comparaison et les gendarmes. | Rattaché à `comparaison-gendarmes` (notion principale), `suites-arithmetiques-geometriques` en second, `utilise: [limite-suite]`. |
| `exercices/…/suites-arithmetiques-geometriques-calcul-1.md` | niveau | Deux sommes arithmétique et géométrique : calcul de première. | Réécrit : somme $\sum k\,q^k$ par décalage d'indice, application à $\sum k\,2^k$. Nouveau titre et nouvelle réponse. |

La fiche démontre la limite de $(q^n)$ avec la comparaison et les opérations sur les limites, vues juste après dans la même étape ; ce sont des savoirs de terminale, laissé tel quel.

#### limite-suite
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/limite-suite-ce-1.md` | ordre | Le corrigé concluait par le théorème des gendarmes (notion postérieure de la même étape). | Conclusion refaite avec la seule définition de la limite. |

#### operations-limites-suites
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/operations-limites-suites.md` | fiche | La preuve du produit concluait « par comparaison » (fiche suivante). | Conclusion par la définition, avec renvoi aux théorèmes de comparaison. |

Les activités sur $\left(1+\frac1n\right)^n$ (QCM 2, calcul 1, carte `un-puissance-infini`) utilisent $\ln$, $\exp$ et $\frac{\ln(1+x)}{x} \to 1$ : savoirs de terminale, conservés.

#### comparaison-gendarmes
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/comparaison-gendarmes-demo-1.md` | rattachement | Utilise la partie entière et la densité de $\mathbb{Q}$. | `utilise: [propriete-archimede-partie-entiere, densite-dans-r]`. |

#### limite-monotone-suites
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/limite-monotone-suites-demo-1.md` | ordre | La question 4 passait par la suite extraite $(H_{2n})$ (`suites-extraites`, postérieure). | Le passage est justifié directement par la définition ; la variante par $H_{2^m}$ reste. |

#### suites-adjacentes
Rien à corriger.

#### suites-extraites
Rien à corriger. `suites-extraites-ce-1` utilise l'infinité des nombres premiers (étape « Équations, divisibilité », postérieure) : résultat connu du lycée, conservé.

### Étape « Limites de fonctions et continuité »

#### fonctions-generalites
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/fonctions-generalites-demo-1.md` | ordre | Exige la limite d'une fonction en $+\infty$ (`limite-fonction`, postérieure) et la composée avec une suite (caractérisation séquentielle, postérieure). | Rattaché à `limite-fonction` (principale) ; corrigé refait par la seule définition (seuil $A$ et propriété d'Archimède), la composée avec une suite reste en variante. |
| `qcm/…/fonctions-generalites-qcm-3.md` | ordre | Justification par « une fonction continue périodique est bornée » (bornes atteintes, postérieure). | Justification directe : une fonction $T$-périodique prend les valeurs qu'elle a sur $[0,T]$, où $|x\sin x| \leq T$. |

La fiche s'appuie sur la dérivée et les primitives (points 3 et 4), savoirs de terminale.

#### limite-fonction
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/limite-fonction.md` | fiche | La composée d'une fonction avec une suite, utilisée par plusieurs activités, n'était énoncée que dans la fiche suivante. | Ajout du cas particulier « composée avec une suite » au point 4. |
| `exercices/…/limite-fonction-critique-1.md` | niveau | Doublon de `operations-limites-suites-critique-1` ($x(\sqrt{1+1/x}-1)$), calcul de terminale. | Réécrit : critique d'une preuve $\varepsilon$-$\delta$ de $x^2 \to 4$ où $\delta$ est choisi sans contrôler $|x+2|$. Nouveau titre, `ligne_fautive: 3`, difficulté 2. |
| `qcm/…/limite-fonction-qcm-1.md` | ordre | Explication par un équivalent ($\sim$), notion postérieure. | Explication par factorisation du terme dominant. |

#### caracterisation-sequentielle
Rien à corriger.

#### continuite
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/continuite-critique-1.md` | ordre | Tout l'exercice repose sur le théorème des valeurs intermédiaires (notion suivante). | Rattaché à `theoreme-valeurs-intermediaires` (principale), `continuite` en second. |
| `exercices/…/continuite-ce-1.md` | rattachement | Utilise la densité de $\mathbb{Q}$ et de $\mathbb{R}\setminus\mathbb{Q}$ et la caractérisation séquentielle. | `utilise: [densite-dans-r, caracterisation-sequentielle]`. |
| `exercices/…/continuite-calcul-1.md` | niveau | Prolongement par quantité conjuguée : calcul de terminale, très proche de `limite-fonction-calcul-1`. | Réécrit : fonction définie par $\lim \frac{x^{2n+1}+ax^2+bx}{x^{2n}+1}$, étude de la continuité en $\pm1$, recherche de $a, b$. Nouveau titre, nouvelle réponse, difficulté 2, `utilise: [suites-arithmetiques-geometriques, operations-limites-suites]`. |

La carte `continuite--carre-un` utilise le théorème des valeurs intermédiaires (notion suivante, programme de terminale) ; ancre conservée, laissée telle quelle.

#### theoreme-valeurs-intermediaires
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/theoreme-valeurs-intermediaires-critique-1.md` | ordre | L'exercice porte sur l'unicité (stricte monotonie) et renvoie au théorème de la bijection (notion postérieure). | Rattaché à `theoreme-bijection` (principale), `theoreme-valeurs-intermediaires` en second. |
| `cartes/analyse/theoreme-valeurs-intermediaires.md` (`#degre-impair`) et la fiche | ordre | $P(x) \sim a_n x^n$ en $\pm\infty$ : notation des équivalents, étape « Analyse asymptotique ». | Remplacé par $P(x) = a_n x^n\,(1 + \varepsilon(x))$ avec $\varepsilon \to 0$ ; ancre inchangée. |

#### bornes-atteintes
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/bornes-atteintes-ce-1.md` | ordre | La question 2 utilisait $\arctan$ (fonctions trigonométriques réciproques, étape « Fonctions usuelles », hors programme du lycée). | Remplacé par $x \mapsto \frac{x}{1+\lvert x\rvert}$, démontré sur place ; $\arctan$ cité en remarque. |
| `qcm/…/bornes-atteintes-qcm-1.md` | ordre | Même usage de $\arctan$. | Remplacé par $x \mapsto \frac{x}{1+\lvert x\rvert}$. |
| `cartes/analyse/bornes-atteintes.md` (`#non-borne`) | ordre | Même usage de $\arctan$. | Verso refait avec $x \mapsto \frac{x}{1+\lvert x\rvert}$ ; ancre inchangée. |
| `notions/analyse/bornes-atteintes.md` | fiche | Même usage de $\arctan$. | Exemple principal remplacé, $\arctan$ en renvoi. |

#### theoreme-bijection
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/theoreme-bijection.md` | fiche | La carte `#injective` (continue et injective sur un intervalle ⇒ strictement monotone) citait un résultat absent de la fiche. | Résultat ajouté à la fiche, avec l'idée de preuve. |


### Étape « Dérivation »

#### derivabilite, operations-derivees, extremum-local
Rien à corriger. Le recto de `derivabilite--dl` parle de « développement limité d'ordre 1 » mais le verso n'utilise que la définition : conservé.

#### tangente-approximation-affine
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/tangente-approximation-affine.md` | ordre | La caractérisation de la tangente comme meilleure approximation affine était écrite avec $o(x-a)$ (étape « Analyse asymptotique »). | Écrite avec $\frac{f(x)-t(x)}{x-a} \to 0$ ; la notation $o$ est annoncée avec un renvoi à `relations-comparaison`. Preuve d'unicité adaptée. |
| `cartes/analyse/tangente-approximation-affine.md` (`#meilleure`) | ordre | Même usage de $o(x-a)$. | Même réécriture ; ancre inchangée. |

#### derivee-reciproque
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/derivee-reciproque-demo-1.md` | ordre | Porte sur $\arcsin$ et $\arctan$, définies à l'étape « Fonctions usuelles ». | Rattaché à `fonctions-trigonometriques-reciproques` (principale), `derivee-reciproque` en second. |

Les cartes `#arctan` et `#arcsin` définissent ces fonctions à titre d'exemple de dérivée d'une réciproque : conservées.

#### theoreme-de-rolle
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/theoreme-de-rolle-demo-1.md` | ordre | « Rolle itéré » : dérivées $n$-ièmes et dérivée troisième, notion `derivees-successives` (étape « Dérivées et convexité »). | Rattaché à `derivees-successives` (principale), `theoreme-de-rolle` en second. |

La fiche mentionne le Rolle itéré avec $f^{(n)}$ comme prolongement ; laissé tel quel (court, et annoncé comme tel).

#### accroissements-finis
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/accroissements-finis-demo-1.md` | ordre | Demandait « un équivalent de $H_n$ » et concluait « la série harmonique diverge » : équivalents et séries sont postérieurs. | Demande la limite de $\frac{H_n}{\ln n}$ ; le mot « équivalent » n'apparaît plus qu'en annonce. Titre conservé (« série harmonique » désigne ici la suite $H_n$). |

#### sens-de-variation-derivee
Rien à corriger.

### Étape « Fonctions usuelles »

#### fonctions-affines-lineaires
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `qcm/…/fonctions-affines-lineaires-qcm-2.md` | niveau | Retrouver une fonction affine par deux points : calcul de collège. | Réécrit : fonction additive, quelles hypothèses (continuité, monotonie) donnent la linéarité. Difficulté 3, `utilise: [densite-dans-r, caracterisation-sequentielle]`. |
| `notions/analyse/fonctions-affines-lineaires.md` | fiche | Le cas des fonctions additives n'y figurait pas. | Ajout d'un point « L'additivité seule ne suffit pas » dans les hypothèses. |

La notion est de niveau collège-lycée par nature (utile pour l'oral) : le reste est conservé (`qcm-1` est un rappel de difficulté 1, `critique-1` a une visée didactique).

#### fonction-exponentielle
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/fonction-exponentielle-calcul-1.md` | niveau | Inéquation $e^{2x} - 3e^x + 2 \leq 0$ : calcul de terminale. | Réécrit : nombre de solutions de $e^x = ax$ selon $a$ (étude de $\frac{e^x}{x}$ sur deux intervalles, théorème de la bijection). Nouveau titre, nouvelle réponse, difficulté 2, `utilise: [theoreme-bijection]`. |

La carte `#autres-definitions` cite la série $\sum \frac{x^n}{n!}$ comme définition possible : culture attendue d'un candidat bac+5, conservée.

#### fonction-logarithme, puissances-croissances-comparees
Rien à corriger. La définition de $\ln$ par l'intégrale (`qcm-3`, `demo-1`) s'appuie sur le lien primitive-intégrale du programme de terminale.

#### fonctions-trigonometriques
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/fonctions-trigonometriques-critique-1.md` | niveau | Même équation $\cos 3x = \cos x$ que `qcm-1`, difficulté 1 : doublon de niveau lycée. | Réécrit : critique d'une preuve de $\frac{\sin x}{x} \to 1$ par $\sin'(0)$, cercle vicieux dans une leçon qui veut établir $\sin' = \cos$. Nouveau titre, `ligne_fautive: 4`, difficulté 2. |
| `exercices/…/fonctions-trigonometriques-calcul-1.md` | niveau | Équation $\cos 2x = \sin x$ : calcul de lycée. | Réécrit : somme $\sum_{k=1}^n \cos(kx)$ par télescopage (noyau de Dirichlet). Nouveau titre, nouvelle réponse. |

#### fonctions-trigonometriques-reciproques
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/fonctions-trigonometriques-reciproques-demo-1.md` | ordre | La question 3 demandait un développement asymptotique avec $o\left(\frac1x\right)$ (étape « Analyse asymptotique »). | Demande la limite de $x\left(\frac{\pi}{2} - \arctan x\right)$, obtenue comme taux d'accroissement ; le $o$ n'apparaît plus qu'en annonce. |

#### fonctions-hyperboliques
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/fonctions-hyperboliques.md` | ordre | « $\operatorname{ch} x \sim \operatorname{sh} x \sim \frac{e^x}{2}$ » : équivalents, postérieurs. | Remplacé par $\operatorname{ch} x - \frac{e^x}{2} \to 0$ et $\operatorname{sh} x - \frac{e^x}{2} \to 0$. |
| `exercices/…/fonctions-hyperboliques-calcul-1.md` | ordre | La question 2 est un changement de variable dans une intégrale (étape « Intégration »). | Rattaché à `changement-de-variable` (principale), `fonctions-hyperboliques` en second. |

### Étape « Dérivées et convexité »

#### limite-de-la-derivee
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/limite-de-la-derivee.md` | ordre | L'exemple $\frac{\sin x}{x}$ passait par un développement limité et un équivalent (étape « Analyse asymptotique »). | Limite de $f'$ obtenue par l'inégalité des accroissements finis appliquée à $x\cos x - \sin x$. |
| `exercices/…/limite-de-la-derivee-calcul-1.md` | ordre | Limite de $\frac{(x-1)e^x + 1}{x^2}$ par le développement limité de $e^x$. | Encadrement de $(x-1)e^x + 1$ entre $\frac{x^2}{2}$ et $e^x\frac{x^2}{2}$ par deux études de fonctions, puis gendarmes ; indices et étape clé adaptés, les DL cités en remarque. |

#### derivees-successives
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/derivees-successives-calcul-1.md` | ordre | Contrôle final par le développement en série de $x^2\sin x$. | Contrôle par le calcul direct de $f'''(0)$. |

#### fonctions-valeurs-complexes, convexite, inegalites-convexite
Rien à corriger.

#### courbes-parametrees
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/courbes-parametrees-calcul-1.md` | ordre | $x(t) \sim t$ : équivalent, postérieur. | Remplacé par $x(t) = t + 1 + \frac{1}{t-1}$. |

**Cas ouvert (parcours).** La classification des points par les entiers $p$ et $q$ se démontre avec la formule de Taylor-Young, ses équivalents et ses $o$ (étape « Analyse asymptotique »). La fiche la présente comme une esquisse ; `qcm-3`, `critique-1` et `vf-1` n'utilisent que l'énoncé. Pour un ordre strict, il faudrait placer `courbes-parametrees` après `formule-taylor-young` dans le parcours.

### Étape « Intégration »

#### integrale-segment
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/integrale-segment-vf-1.md` | niveau | « $\int fg = \int f \int g$ ? » réfuté par $f = g = x$ : calcul de terminale. | Réécrit : $\left(\int_0^1 f\right)^2 \leq \int_0^1 f^2$ par $\int (f-m)^2 \geq 0$, cas d'égalité par stricte positivité. Nouveau titre, difficulté 2. |

**Cas ouvert (parcours).** `qcm-3` et la carte `#existence` invoquent le théorème de Heine (continuité uniforme), dont la fiche `continuite-uniforme` n'existe que dans le parcours bac+3. Conservés : c'est l'ingrédient de la construction de l'intégrale ; à trancher si la voie bac+5 doit l'inclure.

#### sommes-de-riemann
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/sommes-de-riemann-annale-1.md` | ordre | Conclusion par un équivalent ($\sim$). | Remplacée par la limite $\frac{(p+1)\sum k^p}{n^{p+1}} \to 1$, le mot « équivalent » en annonce. |
| `cartes/analyse/sommes-de-riemann.md` (`#serie-somme`) | ordre | Le verso donnait le critère de convergence des séries de Riemann (étape « Séries numériques »). | Verso limité à la distinction des deux notions ; ancre inchangée. |

#### theoreme-fondamental-analyse
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `qcm/…/theoreme-fondamental-analyse-qcm-1.md` | ordre | Parité des primitives justifiée par le changement de variable $t = -s$ (notion postérieure de la même étape). | Justification par la dérivée de $x \mapsto F(-x) \pm F(x)$. |
| `exercices/…/theoreme-fondamental-analyse-annale-1.md` | ordre | Même usage du changement de variable. | Même justification par la dérivée. |
| `exercices/…/theoreme-fondamental-analyse-calcul-1.md` | ordre | Même usage (question 2 et indice). | Imparité de la primitive nulle en $0$ par la dérivée, puis $G(-x) = F(-2x) - F(-x)$. |

#### primitives-usuelles
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/primitives-usuelles-calcul-1.md` | niveau | $\int \tan$ et $\int \frac{x}{1+x^2}$ : calculs de terminale, déjà dans la fiche, `qcm-2` et les cartes. La remarque finale utilisait un changement de variable. | Réécrit : $\int_0^1 \frac{2x+3}{x^2+x+1}\,\mathrm{d}x$ (forme $\frac{u'}{u}$ puis $\arctan$ avec facteur d'échelle). Nouveau titre, nouvelle réponse, difficulté 2. |

Les autres activités sont de niveau terminale (difficulté 1) mais ciblent des erreurs classiques : conservées.

#### integration-par-parties
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/integration-par-parties-demo-1.md` | ordre | Question 4 : $W_{n+1} \sim W_n$ et $W_n \sim \sqrt{\frac{\pi}{2n}}$ (équivalents). | Demande $\frac{W_{n+1}}{W_n} \to 1$ puis la limite de $\sqrt n\,W_n$ ; l'équivalent est annoncé en fin de corrigé. |

#### changement-de-variable, methodes-approchees-integrales
Rien à corriger.

#### inegalites-integrales-valeur-moyenne
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/inegalites-integrales-valeur-moyenne-demo-1.md` | ordre | Dernière ligne : $J_n \sim \frac{1}{2n}$. | Remplacée par $2n\,J_n \to 1$. |

### Étape « Récurrences et équations différentielles »

#### suites-arithmetico-geometriques
Rien à corriger. Niveau terminale assumé (premier contact avec $u_{n+1} = f(u_n)$) ; `critique-1` et `qcm-2` ciblent le passage à la limite sans convergence établie.

#### suites-recurrentes
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/suites-recurrentes-critique-1.md` | niveau | « Suite croissante donc convergente » pour $u_{n+1} = 3u_n - 2$, difficulté 1 : même erreur que `suites-arithmetico-geometriques-critique-1`, `qcm-2` et `suites-recurrentes-qcm-2`, sur une suite arithmético-géométrique. | Réécrit : $u_{n+1} = \frac{1}{1+u_n}$, ligne fausse « $f$ décroissante donc $(u_n)$ décroissante » ; correction par intervalle stable $[\frac12, 1]$ et contraction ($\lvert f'\rvert \leq \frac49$). Confusion `f-monotone-donc-suite-monotone`, difficulté 2. La mention de source (annale bac+3 2026, « situation analogue ») est retirée, l'exercice n'ayant plus de rapport avec elle. |

#### suites-recurrentes-lineaires-ordre-2
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/suites-recurrentes-lineaires-ordre-2.md` | ordre | $F_n \sim \frac{\varphi^n}{\sqrt5}$ (équivalent). | Remplacé par $F_n - \frac{\varphi^n}{\sqrt5} \to 0$ ($F_n$ est l'entier le plus proche). |

#### suites-complexes
Rien à corriger.

#### edo-lineaire-ordre-1
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/edo-lineaire-ordre-1-calcul-1.md` | niveau | Reprenait mot pour mot l'exemple « variation de la constante » de la fiche ($y' - \frac yx = x\ln x$). | Réécrit : $(1-x^2)y' - xy = 1$ sur $]-1,1[$, $y(0) = 0$, solution $\frac{\arcsin x}{\sqrt{1-x^2}}$. `utilise: [fonctions-trigonometriques-reciproques]`, nouveau titre. |

Les QCM de difficulté 1 (`qcm-1`, `qcm-3`) sont des rappels : conservés.

#### edo-variables-separables
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/edo-variables-separables-critique-1.md` | ordre | `notions` citait `primitives-fractions-rationnelles` (étape « Intégrales généralisées »). | Retiré : la décomposition $\frac{1}{y(1-y)} = \frac1y + \frac1{1-y}$ se vérifie directement et figure dans la fiche. |

#### edo-ordre-2-coefficients-constants
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/edo-ordre-2-coefficients-constants-calcul-1.md` | niveau | Reprenait l'exemple « second membre résonant » de la fiche ($y'' - 3y' + 2y = e^x$). | Réécrit : $y'' - 2y' + y = e^x + \cos x$, $y(0) = y'(0) = 0$ (racine double, $k = 2$, superposition). Nouveau titre, nouvelle réponse. |
| `exercices/…/edo-ordre-2-coefficients-constants-vf-1.md` | niveau | « Les solutions de $y'' + y = \cos x$ sont bornées » : réponse écrite dans la fiche (« Résonance pure ») et dans la carte `#resonance`. | Réécrit : « toutes les solutions de $y'' + by' + cy = 0$ tendent vers $0$ en $+\infty$ si et seulement si $b > 0$ et $c > 0$ » (vrai), preuve par cas sur $\Delta$. Difficulté 3, geste `rediger-preuve`. |

### Étape « Analyse asymptotique »

#### relations-comparaison
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/relations-comparaison-ce-1.md` | niveau | Reprenait l'exemple de la fiche ($n^{(-1)^n}$ et $1$) ; la conclusion laissait croire que l'incomparabilité tient à l'oscillation. | Réécrit : deux suites **croissantes** incomparables ($v_n = n$, $u_n$ en escalier sur les blocs $[2^{2^k}, 2^{2^{k+1}}[$). Nouveau titre, difficulté 3. |

#### equivalents-usuels
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/equivalents-usuels-critique-1.md` | niveau, ordre | $\tan x - \sin x$ : quatrième occurrence (fiche, carte `#difference`, `qcm-1`) ; « autre méthode » par les DL (lien `[[dl-usuels]]`, notion postérieure). | Réécrit : $\lim \frac{\ln \cos 2x}{\ln \cos x}$, ligne fautive « on compose $\cos 2x \sim \cos x$ par $\ln$ » (limite $1$). Réponse $4$, confusion `composer-un-equivalent`. |
| `exercices/…/equivalents-usuels-calcul-1.md` | niveau | $\left(\cos\frac1n\right)^{n^2}$ : identique à la carte `#un-puissance-infini`. | Réécrit : $\left(\frac{\ln(n+1)}{\ln n}\right)^{n\ln n} \to e$ (deux substitutions). Difficulté 3. |
| `qcm/…/equivalents-usuels-qcm-1.md` | ordre | Un retour citait le DL de $\tan$ avec $o(x^3)$. | Formulé sans DL. |
| `cartes/analyse/equivalents-usuels.md` (`#harmonique`) | ordre | « comparaison série-intégrale » (étape « Séries numériques »). | Remplacé par l'intégration de $\frac1{k+1} \leq \frac1t \leq \frac1k$ ; ancre inchangée. |

#### formule-taylor-young
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/formule-taylor-young-vf-1.md` | ordre | Porte sur « DL d'ordre 2 ⇒ deux fois dérivable », avec `developpements-limites` (notion suivante) en entête. | `notions: [developpements-limites, formule-taylor-young]` : l'activité est rattachée à la fiche des DL. |

#### developpements-limites
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/developpements-limites-critique-1.md` | niveau | $e^{\cos x}$ : cinquième occurrence (fiche deux fois, cartes `#composition` et `#exemple-composition`, `qcm-1`). | Réécrit : $\lim\left(\frac1x - \frac{1}{\ln(1+x)}\right)$, ligne fautive « $o\left(\frac1x\right)$ tend vers $0$ ». Réponse $-\frac12$, confusion `o-un-egal-zero`. |
| `exercices/…/developpements-limites-ce-1.md` | niveau, ordre | Fonction plate $e^{-1/x^2}$ : exemple et carte de la fiche ; la conclusion parlait de série entière. | Réécrit : $f = e^{-1/x^2}\mathbf{1}_{\mathbb{Q}}$, DL nuls à tout ordre en $0$, continue en aucun point de $\mathbb{R}^*$, donc pas deux fois dérivable en $0$. `utilise: [densite-dans-r, caracterisation-sequentielle]`, confusion `dl-donc-derivable`. |

#### dl-usuels
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/dl-usuels.md` | ordre | « Un DL n'est pas une série… la série diverge » (étape « Séries numériques »). | Reformulé avec les sommes $S_n(2)$ : $\lvert S_n(2) - S_{n-1}(2)\rvert = \frac{2^n}{n} \to +\infty$. |
| `exercices/…/dl-usuels-calcul-1.md` | niveau | DL$_5$ de $\arcsin$ : exemple de la fiche, mot pour mot. | Réécrit : DL$_2$ de $(1+x)^{1/x}$ (composition après mise en facteur de $e$), puis $n^2\left(\left(1+\frac1n\right)^n - e + \frac{e}{2n}\right) \to \frac{11e}{24}$. |
| `exercices/…/dl-usuels-vf-1.md` | niveau, ordre | Même contenu que le point « Un DL n'est pas une série » de la fiche, rédigé avec les séries. | Réécrit : position de $\sqrt{1+2x} - \ln(1+x)$ par rapport à sa tangente en $0$ ; le terme d'ordre $2$ est nul, il faut l'ordre $3$ (point d'inflexion). Réponse « faux ». |

#### applications-dl
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `qcm/…/applications-dl-qcm-1.md` | niveau | $\frac{\sin x - x\cos x}{x^3}$ : exemple de la fiche. | Remplacé par $\lim \frac{x - \sin x}{\tan x - x} = \frac12$. |
| `exercices/…/applications-dl-critique-1.md` | niveau | Asymptote de $\sqrt{x^2+x+1}$ : quatrième occurrence (fiche, carte `#exemple-asymptote`, `qcm-3`). | Réécrit avec $(x+1)e^{1/x}$ : même erreur ($x\cdot o(1) = o(1)$), asymptote $y = x + 2$, courbe au-dessus. |

`calcul-1` ($\frac{1}{\sin^2 x} - \frac{1}{x^2}$) et `calcul-2` (asymptote de $x^2\ln(1+\frac1x)$ en $\pm\infty$) sont conservés.

#### taylor-reste-integral
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/taylor-reste-integral.md` | ordre | « Série exponentielle », $e^x = \sum_{k=0}^{+\infty}\frac{x^k}{k!}$. | Reformulé : les sommes $\sum_{k=0}^n \frac{x^k}{k!}$ tendent vers $e^x$ à $x$ fixé. |
| `exercices/…/taylor-reste-integral-calcul-1.md` | niveau | « Combien de termes pour approcher $e$ ? » : exemple de la fiche et carte `#calcul-e`, même réponse. | Réécrit : approcher $\ln\frac32$ à $10^{-3}$ par Taylor-Lagrange ($n = 7$, majoration non optimale), comparaison avec $\ln 2$ ($n = 999$). |

**Cas ouvert.** `taylor-reste-integral-annale-1` cite, dans « Erreurs fréquentes », la confusion entre DL et développement en série entière relevée par le jury : conservé (citation du rapport), bien que la notion soit postérieure.

### Étape « Séries numériques »

**Cas ouvert (parcours).** Le critère des séries alternées (`series-alternees`) n'existe que dans le parcours bac+3. Plusieurs contenus de la voie bac+5 l'utilisent pour affirmer que $\sum\frac{(-1)^n}{\sqrt n}$ converge : fiches `series-termes-positifs` et `series-absolument-convergentes`, `series-absolument-convergentes-qcm-2` et `qcm-3`, `series-termes-positifs-vf-1`, et plus loin la fiche `series-de-fonctions`. Dans la fiche `series-termes-positifs`, un argument direct a été ajouté (regroupement des termes deux à deux et accroissements finis). Il reste à décider si la voie bac+5 doit inclure `series-alternees`.

#### series-numeriques
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/series-numeriques-calcul-1.md` | niveau | Télescopage de $\frac{1}{n(n+1)(n+2)}$ : variante immédiate de l'exemple $\frac{1}{n(n+1)}$ de la fiche. | Réécrit : $\sum_{n\geq0}\arctan\frac{1}{n^2+n+1}=\frac\pi2$ (formule $\arctan a-\arctan b$ démontrée, puis télescopage). `utilise: [fonctions-trigonometriques-reciproques]`, nouveau titre, nouvelle réponse. |

#### series-reference
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/series-reference.md`, carte `#exposant-variable`, `qcm-3` | ordre | La divergence de $\sum\frac{1}{n^{1+1/n}}$ reposait sur la comparaison par équivalents (fiche suivante, `series-termes-positifs`). | Remplacée par $n^{1/n}\leq2$, donc terme $\geq\frac{1}{2n}$ et sommes partielles $\geq\frac12H_N$. |
| `exercices/…/series-reference-vf-1.md` | niveau, ordre | Même exemple que la fiche, la carte et `qcm-3`, même argument par équivalents. | Réécrit : si $\alpha_n>1$ et $(\alpha_n-1)\ln n\to0$, la série $\sum\frac{1}{n^{\alpha_n}}$ diverge (vrai), avec $\alpha_n=1+\frac1n$ et $1+\frac1{\sqrt n}$ en application. Geste `rediger-preuve`. |
| `exercices/…/series-reference-calcul-1.md` | niveau | Somme de deux séries géométriques, difficulté 1. | Réécrit : $\sum\frac{n}{2^n}=2$ par la manipulation $S_N-\frac12S_N$ sur les sommes partielles. Difficulté 2. |

#### series-termes-positifs
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/series-termes-positifs.md`, carte `#equivalents-signe` | ordre | Convergence de $\sum\frac{(-1)^n}{\sqrt n}$ par le critère des séries alternées (bac+3). | Argument direct ajouté (voir le cas ouvert ci-dessus). |

`critique-1` et `vf-1` (difficulté 1) ciblent des erreurs classiques sur le signe : conservés.

#### comparaison-serie-integrale
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/comparaison-serie-integrale-ce-1.md` | niveau | $\sin^2(\pi x)$ : exemple de la fiche, de la carte `#sans-decroissance` et de `qcm-1`. | Réécrit dans l'autre sens et plus fort : fonction continue positive à bosses triangulaires, intégrale de limite finie, $g(n)=n\to+\infty$. Difficulté 3, confusion `integrale-converge-donc-f-tend-vers-0` ajoutée. |

**Doublon.** `comparaison-serie-integrale-annale-1` et `equivalents-usuels-annale-1` reprennent toutes deux les questions 5 et 7 de l'exercice 2 de l'épreuve 1 bac+3 2026 ($H_n-\ln n$). Les deux sont conservées (annale réelle, deux éclairages : encadrement intégral seul, puis comparaison série-intégrale) ; à fusionner si l'on veut éviter la répétition.

#### series-absolument-convergentes
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `notions/analyse/series-absolument-convergentes.md` | ordre | Convergence de $\sum\frac{z^n}{n!}$ « par la règle de d'Alembert » (fiche suivante). | Comparaison directe à une série géométrique pour $n\geq2\lvert z\rvert$ ; la règle est citée comme prolongement. |

#### regle-de-dalembert
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/regle-de-dalembert-vf-1.md` | niveau | « $\frac{u_{n+1}}{u_n}<1$ donc convergence ? » avec $\frac1n$ : déjà dans la fiche, la carte `#rapport-inferieur-a-un` et `qcm-1`. | Réécrit : $\frac{u_{n+1}}{u_n}\leq1-\frac2n$ entraîne la convergence (comparaison des rapports avec $\frac{1}{(n-1)^2}$), alors que $1-\frac1n$ ne permet pas de conclure. Réponse « vrai », difficulté 3. |

### Étape « Intégrales généralisées »

#### primitives-fractions-rationnelles
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/primitives-fractions-rationnelles-critique-1.md` | niveau | Facteur $\frac1\beta$ oublié devant $\arctan$ (difficulté 1) : déjà dans la fiche, la carte `#arctan` et `qcm-1`. | Réécrit : $\int_0^1\frac{\mathrm{d}x}{(x+1)^2(x+2)}$, ligne fautive « décomposition sans le terme $\frac{1}{x+1}$ » ; réponse $\frac12+\ln\frac34$. Difficulté 2. |

`annale-1` recoupe l'exemple de la fiche ($I_2=\ln\frac43$) et `series-termes-positifs-annale-1` (mêmes intégrales $I_n$) : conservée, c'est une annale.

#### integrales-generalisees
Rien à corriger. `calcul-1` et `annale-1` sont simples mais complets ; `vf-1` reprend la carte `#limite-nulle` sous forme de preuve rédigée.

#### integrales-generalisees-positives
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/integrales-generalisees-positives-ce-1.md` | niveau | Fonction « triangles » non bornée d'intégrale convergente : construction donnée dans la fiche (dernier exemple). | Réécrit : sur $[1,+\infty[$, $\int f$ convergente et $\int f^2$ divergente ; preuve qu'il faut $f$ non bornée, puis triangles de hauteur $n$ et demi-base $\frac1{n^3}$ ($\int_{B_n}f^2=\frac{2}{3n}$). |

`demo-1` (fonction $\Gamma$) développe en preuve complète un résultat esquissé dans la fiche : conservée. `qcm-3` reprend des exemples de la fiche : conservé (rappel).

#### integrales-absolument-convergentes
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/integrales-absolument-convergentes-calcul-1.md` | niveau | $\int_0^{+\infty}e^{-2t}\cos 3t$ : même calcul que l'exemple de la fiche ($e^{-t}\cos t$). | Réécrit : $\int_0^{+\infty}e^{-t}\lvert\sin t\rvert\,\mathrm{d}t=\frac{1+e^{-\pi}}{2(1-e^{-\pi})}$, découpage en périodes et série géométrique. `utilise: [series-reference]`, difficulté 3. |
| `exercices/…/integrales-absolument-convergentes-vf-1.md` | niveau | Contre-exemple aux équivalents sans signe : celui de la fiche et de la carte `#equivalents-signe`, avec les deux faits clés admis. | Réécrit : si $\int f$ et $\int\lvert f'\rvert$ convergent, alors $f\to0$ (vrai), et pourquoi la seule convergence de $\int f$ ne suffit pas. |

#### Retour sur `comparaison-serie-integrale-ce-1`
La première réécriture de l'étape « Séries numériques » (bosses de hauteur $n$) reprenait la construction de `integrales-generalisees-positives-ce-1`. Elle utilise maintenant des bosses de hauteur $\frac1n$ : fonction de limite nulle, intégrale convergente, série $\sum g(n)$ divergente.

### Étape « Suites et séries de fonctions »

#### convergence-simple-uniforme
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/convergence-simple-uniforme-critique-1.md` | niveau | Bosse $nx\,e^{-nx}$ : exemple de la fiche, de la carte `#bosse` et de `qcm-3`. | Réécrit : $x^n(1-x)$ sur $[0,1]$. Le candidat déduit à tort la non-convergence uniforme de celle de $x^n$ (ligne 4) ; en fait $\sup = \left(\frac{n}{n+1}\right)^n\frac{1}{n+1} \to 0$. |
| `exercices/…/convergence-simple-uniforme-vf-1.md` | niveau | $x^n$ sur $[0,a]$ et sur $[0,1[$ : fiche, carte `#reunion` et `qcm-1` (difficulté 1). | Réécrit : produit de deux suites uniformément convergentes (faux sur $\mathbb{R}$ avec $x + \frac1n$, vrai pour des limites bornées). |

#### regularite-limite-uniforme
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/regularite-limite-uniforme-ce-1.md` | niveau | $n^3x(1-x)^n$ : l'exemple $n^2x(1-x)^n$ de la fiche et de la carte `#ce-integrale`, multiplié par $n$. | Réécrit : théorème de la double limite en $+\infty$, où la convergence uniforme sur les segments ne suffit pas ($\frac{x}{x+n}$). Confusion `uniforme-sur-segments-donc-sur-intervalle`. |

`demo-1`, `annale-1` et les QCM : conservés.

#### derivation-suites-fonctions
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/derivation-suites-fonctions-ce-1.md` | niveau | $\sqrt{x^2 + 1/n^2}$ : exemple de la fiche, de la carte `#ce-racine` et de la fiche `convergence-simple-uniforme`. | Réécrit : polynômes $P_{n+1} = P_n + \frac{x^2 - P_n^2}{2}$ qui convergent uniformément vers $\lvert x\rvert$ sur $[-1,1]$ (borne $\frac{2}{n+1}$). `utilise: [suites-recurrentes]`, difficulté 3. |
| `exercices/…/derivation-suites-fonctions-vf-1.md` | niveau | $\frac{x}{1+n^2x^2}$ : exemple de la fiche et de la carte `#ce-bosse`. | Réécrit : dérivées uniformément convergentes sur $\mathbb{R}$ sans convergence uniforme des fonctions ($\frac xn$) ; vrai sur un intervalle borné. |

#### series-de-fonctions
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/series-de-fonctions-calcul-1.md` | niveau | $\sum \frac{x^2}{(1+x^2)^n}$ : exemple de la fiche et de la carte `#somme-discontinue`. | Réécrit : $\int_0^1 x^{-x}\,\mathrm{d}x = \sum_{k \geq 1} k^{-k}$ (convergence normale, intégration terme à terme, $\int_0^{+\infty} u^n e^{-u} = n!$). `utilise: [taylor-reste-integral, integrales-generalisees-positives]`. |
| `exercices/…/series-de-fonctions-vf-1.md` | niveau, ordre | $\sum \frac{(-1)^n}{n+x}$ : exemple de la fiche, de la carte `#cu-pas-cn` et de `qcm-1`, et qui repose sur `series-alternees` (hors parcours bac+5). | Réécrit : somme continue sans intégration terme à terme (série télescopique de $g_n = nx\,e^{-nx^2}$). |

`demo-1` (fonction $\zeta$) développe en preuve complète un exemple de la fiche : conservée.

#### series-entieres-rayon
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/series-entieres-rayon-critique-1.md` | niveau | D'Alembert sur une série lacunaire : même erreur que l'exemple de la fiche, la carte `#lacunaire` et `qcm-2`. | Réécrit : $c_n = n!\left(e - \sum_{k \leq n}\frac{1}{k!}\right)$ ; la ligne fautive prend le rayon d'une différence pour le minimum des rayons ($0$), alors que $R = 1$. `utilise: [taylor-reste-integral]`, difficulté 3. |
| `exercices/…/series-entieres-rayon-vf-1.md` | niveau | Semi-convergence en $1$ ⇒ rayon $1$ : « conséquence utile » énoncée et prouvée dans la fiche. | Réécrit : rayon de $\sum a_nb_nx^n$ ; on a $R \geq R_aR_b$, sans égalité en général. |

`calcul-1` utilise le critère des séries alternées en $-\frac13$ (voir le cas ouvert sur `series-alternees`).

#### series-entieres-regularite
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/series-entieres-regularite-calcul-1.md` | niveau | $\sum \frac{(n+1)(n+2)}{2^n} = 16$ : même méthode que l'exemple de la fiche ($\sum \frac{n^2}{2^n}$), que `qcm-2` et que `series-reference-calcul-1`. | Réécrit : $\sum \frac{x^n}{n(n+1)}$ sur $[-1,1]$ ; valeur en $-1$ ($1 - 2\ln 2$) par continuité au bord grâce à la convergence normale. Difficulté 3. |

#### developpements-serie-entiere
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/developpements-serie-entiere-calcul-1.md` | niveau | $\frac{1}{x^2 - 5x + 6}$ : même modèle que l'exemple de la fiche. | Réécrit : $\ln(1 + x + x^2) = \ln(1 - x^3) - \ln(1 - x)$, coefficients $\frac1n$ ou $-\frac2n$, $R = 1$. |

`ce-1` ($e^{-1/x^2}$) est l'exemple de la fiche, mais la fiche ne fait que l'énoncer et l'exercice en demande la preuve complète : conservé. `annale-2` (dérangements) utilise le critère des séries alternées.

### Notions du seul parcours bac+3

Ordre de `capes-ext-bac3-2027.yaml`. Pour ces notions, l'ordre de référence est celui du parcours bac+3.

#### continuite-uniforme
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/continuite-uniforme-demo-1.md` | niveau | Racine carrée uniformément continue et non lipschitzienne : exemple de la fiche, cartes `#racine` et `#lipschitz`, `qcm-1`. | Réécrit : continue sur $[0,+\infty[$ avec limite finie ⇒ uniformément continue (Heine sur $[0, A+1]$, chevauchement) ; application à $\frac{\sin(x^3)}{1+x}$, uniformément continue et non lipschitzienne (par des suites, sans dérivée). |
| `exercices/…/continuite-uniforme-vf-1.md` | niveau | $\sin(x^2)$ continue bornée non uniformément continue : exemple de la fiche. | Réécrit : une fonction uniformément continue sur $\mathbb{R}$ vérifie $\lvert f(x)\rvert \leq a\lvert x\rvert + b$ (vrai) ; conséquence pour $x^2$. |

Les deux réécritures évitent les dérivées : dans le parcours bac+3, la notion est dans l'étape « continuité », avant `derivabilite`. La fiche, elle, cite déjà `[[accroissements-finis]]` pour les fonctions à dérivée bornée (dépendance postérieure, laissée en cas ouvert : la phrase est une remarque). `critique-1` (preuve fautive de Heine) : conservée.

#### series-alternees
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/series-alternees-ce-1.md` | niveau | $\frac{(-1)^n}{\sqrt n} + \frac1n$ : exemple de la fiche, cartes `#sans-decroissance` et `#equivalent`, `qcm-1`. | Réécrit : série alternée convergente, non absolument, avec $(a_n)$ décroissante à partir d'aucun rang ($a_n = \frac1n + \frac{(-1)^n}{n^{3/2}}$) ; la décroissance est suffisante, pas nécessaire. |
| `exercices/…/series-alternees-critique-1.md` | niveau | $\frac{(-1)^n}{\sqrt n + (-1)^n}$ : dernier exemple de la fiche et `qcm-3`. | Réécrit : « $\ln 2 = 0$ » en séparant $\sum \frac{(-1)^{n+1}}{n}$ en deux séries divergentes (ligne 2) ; calcul correct par $S_{2N} = H_{2N} - H_N$. `utilise: [comparaison-serie-integrale]`. |

`calcul-1` (valeur approchée de $\frac1e$) : simple, mais il demande le rang et le sens de l'approximation ; conservé.

#### systemes-differentiels-lineaires
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/systemes-differentiels-lineaires-vf-1.md` | niveau | $x' = -2y$, $y' = 2x$ : exemple de rotation de la fiche (carte `#rotation`), avec un facteur 2. | Réécrit : valeurs propres de partie réelle nulle n'entraînent pas des solutions bornées (contre-exemple nilpotent) ; caractérisation exacte en dimension 2. |

#### fonctions-deux-variables
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/fonctions-deux-variables-ce-1.md` | niveau | $\frac{x^2y}{x^4+y^2}$ : exemple de la fiche, carte `#droites`, `qcm-2`. | Réécrit : $\frac{x^3y}{x^6+y^2}$, limite nulle le long des droites **et** des paraboles $y = cx^2$, valeur $\frac12$ sur $y = x^3$. Difficulté 3. |
| `exercices/…/fonctions-deux-variables-critique-1.md` | niveau | Même fonction, même erreur (majoration polaire dépendant de $\theta$) que la fiche et `qcm-3`. | Réécrit : $\frac{xy^2}{x^2+y^4}$, inégalité $y^2 \leq y^4$ appliquée près de $0$ (ligne 4). |
| `exercices/…/fonctions-deux-variables-vf-1.md` | niveau | $\frac{xy}{x^2+y^2}$ séparément continue : exemple de la fiche, carte `#partielles`, `qcm-1`. | Réécrit : une fonction continue qui tend vers $+\infty$ à l'infini atteint un minimum (vrai) ; application à $x^4 + y^4 - 4xy$. |

#### derivees-partielles-gradient
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/derivees-partielles-gradient-calcul-1.md` | niveau | Calcul direct de gradient et de plan tangent, difficulté 1. | Réécrit : gradient en coordonnées polaires ($\|\nabla f\|^2 = g_r^2 + \frac{1}{r^2}g_\theta^2$), application à $\arctan\frac yx$. Difficulté 2. |
| `exercices/…/derivees-partielles-gradient-ce-1.md` | niveau | $\frac{xy}{x^2+y^2}$ : premier exemple de la fiche et carte `#partielles-continuite`. | Réécrit : $\frac{x^3y}{x^4+y^2}$, continue, toutes dérivées directionnelles nulles, non différentiable. Difficulté 3. |

`demo-1` et `annale-1` : conservées.

#### points-critiques-deux-variables
Rien à corriger : `calcul-1` ($x^3 + y^3 - 3xy$), `critique-1` (cas douteux tranché à tort) et `annale-1` ne recopient pas la fiche.

#### courbes-polaires
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/courbes-polaires-vf-1.md` | niveau | $\rho = \cos\theta$ et $\rho$ négatif : exemple de la fiche, carte `#rho-negatif`, `qcm-1` (difficulté 1). | Réécrit : $\lvert\rho\rvert \to +\infty$ n'entraîne pas d'asymptote ($\rho = \frac{1}{\theta^2}$, branche parabolique ; aucune droite n'est asymptote). |

#### longueur-arc
| Fichier | Type | Problème | Décision |
|---|---|---|---|
| `exercices/…/longueur-arc-calcul-1.md` | niveau | Arche de cycloïde : exemple de la fiche et carte `#cycloide`. | Réécrit : spirale logarithmique $\rho = e^{-k\theta}$, infinité de tours en longueur finie $\frac{\sqrt{1+k^2}}{k}$ ; comparaison avec la spirale hyperbolique. `utilise: [integrales-generalisees]`. |
| `exercices/…/longueur-arc-critique-1.md` | niveau | Cardioïde de longueur nulle (valeur absolue oubliée) : fiche, carte `#cardioide` ; difficulté 1. | Réécrit : invariance par changement de paramètre appliquée à $\varphi(u) = u^2$, non bijectif ; la longueur vaut $4\pi$. |

### Confusions (`contenus/confusions/analyse.yaml`)

Les 119 confusions ont été relues (exemple, contre-exemple, renvoi aux rapports du jury).

| Confusion | Type | Problème | Décision |
|---|---|---|---|
| `croissante-donc-pas-extremum` | exactitude | « Seule une fonction strictement monotone… n'a pas d'extremum local » : formulation qui affirme une réciproque non démontrée. | Reformulé : une fonction strictement monotone sur un intervalle ouvert n'a aucun extremum local. |
| `image-segment-extremites` | exactitude | « L'égalité avec $[f(a), f(b)]$ n'est vraie que si $f$ est croissante » : faux ($f(a)$ minimum et $f(b)$ maximum suffisent). | Reformulé avec la condition exacte. |
| `uniformement-continue-donc-lipschitzienne` | rattachement | Plus aucune activité ne la citait après la réécriture des exercices de `continuite-uniforme`. | Ajoutée à `continuite-uniforme-demo-1`, qui montre une fonction uniformément continue non lipschitzienne. |

Toutes les confusions sont citées par au moins une activité. Doublon signalé, non fusionné (ce serait modifier des activités de plusieurs notions) : `puissance-variable-derivee` (lot 3, citée par `operations-derivees-qcm-1`) et `derivee-exposant-variable` (lot 5, citée par trois activités) décrivent la même erreur, $(a^x)' = x\,a^{x-1}$.
