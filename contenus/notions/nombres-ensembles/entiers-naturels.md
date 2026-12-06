---
id: entiers-naturels
titre: "Les entiers naturels : bon ordre et récurrence"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[raisonnement-par-recurrence]]", "[[relations-ordre]]"]
ouvre_sur: ["[[construction-z-q]]", "[[divisibilite-division-euclidienne]]"]
voir_aussi: ["[[divisibilite-division-euclidienne]]", "[[nombres-irrationnels]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une présentation axiomatique usuelle (Peano) : $\mathbb{N}$ est un ensemble muni d'un élément $0$ et d'une application successeur $s : \mathbb{N} \to \mathbb{N}$ telle que :

- $s$ est injective ;
- $0$ n'est le successeur d'aucun élément ;
- (axiome de récurrence) toute partie $A$ de $\mathbb{N}$ qui contient $0$ et vérifie $s(A) \subset A$ est égale à $\mathbb{N}$.

On définit ensuite l'addition, la multiplication et l'ordre usuel $\leq$, qui est un ordre total (voir [[relations-ordre]]).

## Énoncé

1. **Bon ordre.** Toute partie non vide de $\mathbb{N}$ admet un plus petit élément.
2. Toute partie non vide et **majorée** de $\mathbb{N}$ admet un plus grand élément.
3. **Descente infinie.** Il n'existe pas de suite $(u_n)_{n \in \mathbb{N}}$ d'entiers naturels strictement décroissante.
4. Le principe de récurrence (voir [[raisonnement-par-recurrence]]) et le bon ordre sont équivalents, une fois les autres propriétés de $\mathbb{N}$ acquises.

Idée de la preuve du point 1 à partir de la récurrence : si $A$ n'a pas de plus petit élément, on montre par récurrence forte que, pour tout $n$, $n \notin A$, donc $A = \varnothing$.

Au collège et au lycée, les entiers naturels ne sont pas définis ; le bon ordre est utilisé implicitement (plus petit diviseur premier, par exemple).

## Exemples et contre-exemples

- Tout entier $n \geq 2$ a un diviseur premier : le plus petit diviseur de $n$ supérieur ou égal à $2$ existe par bon ordre, et il est premier.
- Le bon ordre est faux dans $\mathbb{Z}$ (pas de minorant) et dans $\mathbb{Q}_+$ : $\{1/n \mid n \in \mathbb{N}^*\}$ n'a pas de plus petit élément.
- Le bon ordre donne l'existence d'une écriture irréductible d'un rationnel $r > 0$ : parmi les écritures $r = p/q$ avec $p, q \in \mathbb{N}^*$, on prend celle de plus petit dénominateur. C'est le ressort des preuves d'irrationalité de $\sqrt{2}$ (voir [[nombres-irrationnels]]).

## Erreurs classiques

- Invoquer un « plus petit élément » d'une partie de $\mathbb{N}$ sans vérifier qu'elle est non vide.
- Appliquer le bon ordre à une partie de $\mathbb{Z}$ ou de $\mathbb{R}_+$.
- Définir la division euclidienne sans justifier l'existence du quotient (le jury 2026, bac+5, le relève) : elle repose sur le point 2 ou sur le bon ordre (voir [[divisibilite-division-euclidienne]]).

## À l'oral

Bac+5 : leçons 06 (multiples, diviseurs, nombres premiers), 07 (PGCD) et 42 (types de raisonnement). La construction de $\mathbb{N}$ est au programme des écrits des deux concours.
