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

