---
id: tableur
titre: "Tableur : formules et recopie"
domaine: algorithmique
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-affectation]]"]
ouvre_sur: []
voir_aussi: ["[[algorithmes-suites]]", "[[statistique-position]]", "[[outils-numeriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **tableur** organise des données dans des cellules repérées par une colonne et une ligne (`B3`). Une cellule contient une valeur ou une **formule**, qui commence par `=` et peut faire référence à d'autres cellules ; la valeur affichée est recalculée dès qu'une cellule utilisée change.

La **recopie** (vers le bas ou vers la droite) d'une formule adapte les références :

- une référence **relative** (`B2`) est décalée : `=B2+1` en `B3` devient `=B3+1` en `B4` ;
- une référence **absolue** (`$E$1`) ne change pas ;
- une référence **mixte** (`$E1` ou `E$1`) bloque seulement la colonne ou seulement la ligne.

Ces mécanismes en font un outil naturel pour les suites (une ligne par rang), les séries statistiques (fonctions `SOMME`, `MOYENNE`, `MEDIANE`, `NB.SI`) et les simulations (`ALEA()`, `ALEA.ENTRE.BORNES(1;6)`). Le tableur figure dans les programmes du cycle 4 et du lycée.

## Exemples et contre-exemples

**Suite arithmético-géométrique** $u_0 = 2$, $u_{n+1} = 0{,}5\,u_n + 3$ : en colonne A les rangs (`A2` contient 0, `A3` contient `=A2+1`), en colonne B les termes (`B2` contient 2, `B3` contient `=0,5*B2+3`), puis on recopie la ligne 3 vers le bas. La ligne $n + 2$ contient $n$ et $u_n$.

**Paramètre dans une cellule.** Si la raison $q$ d'une suite géométrique est saisie en `E1`, la formule `=B2*$E$1` en `B3` se recopie correctement ; avec `=B2*E1`, la recopie en `B4` donnerait `=B3*E2`, qui fait référence à une cellule vide.

**Fibonacci.** Avec 1 en `B2` et en `B3`, la formule `=B2+B3` en `B4` recopiée vers le bas donne les termes successifs : une récurrence d'ordre 2 se traite aussi simplement qu'une récurrence d'ordre 1. C'est l'outil utilisé par un élève dans l'écrit 2 bac+5 de 2026 (partie 2 B).

## Erreurs classiques

- Oublier le symbole `$` pour un paramètre, ce qui décale sa référence à la recopie.
- Saisir une valeur calculée à la main au lieu d'une formule : la feuille ne se met plus à jour.
- Décaler les rangs : si la ligne 2 contient $u_0$, le terme $u_n$ est en ligne $n + 2$.
- Utiliser le point au lieu de la virgule décimale (ou l'inverse) selon la langue du logiciel, ce qui transforme un nombre en texte.

## À l'oral

Leçons 05 (statistique), 24 (pourcentages et taux d'évolution), 28 (suites) et 40 (modèles d'évolution). Le tableur permet de conjecturer (limite, seuil, sens de variation) ; la preuve reste à faire.
