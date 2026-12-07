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

<!-- DECOMPTE -->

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

