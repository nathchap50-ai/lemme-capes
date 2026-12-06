---
id: lecon-plan-lecon-4
type: oral-lecon
titre: "Leçon 06 : multiples et diviseurs dans N, nombres premiers"
notions: [lecon-plan, divisibilite-division-euclidienne, nombres-premiers, decomposition-facteurs-premiers]
geste: expliquer-oral
difficulte: 2
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [propriete-non-demontrable, definition-vs-propriete]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 06, *Multiples et diviseurs dans $\mathbb{N}$, nombres premiers* (liste des leçons, rapport du jury bac+5 2026, p. 17).

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes. Indique les niveaux concernés (du cycle 4 à la terminale), donne les énoncés avec leur statut, des exemples et des exercices, et propose au moins trois développements.

## Indices
1. Le cadre est $\mathbb{N}$ : ne dérive pas vers $\mathbb{Z}$, les congruences ou le PGCD, qui ont leurs propres leçons (07 et 08).
2. Le jury 2026 a relevé des définitions données sans garantie d'existence (division euclidienne) : énonce et sache démontrer l'existence et l'unicité.
3. Toute propriété admise au collège (unicité de la décomposition) doit pouvoir être démontrée à la demande.

## Étape clé
Articuler les trois parties autour d'un fil : les diviseurs d'un entier sont déterminés par sa décomposition en facteurs premiers, qui repose sur l'existence d'un diviseur premier pour tout entier $n \geq 2$.

## Corrigé

**Niveaux.** Cycle 4 : multiples, diviseurs, critères de divisibilité, nombres premiers, décomposition en produit de facteurs premiers (unicité admise), problèmes de partage. Seconde : multiples, diviseurs, nombres premiers, parité, démonstrations simples. Terminale, option mathématiques expertes : divisibilité dans $\mathbb{Z}$, division euclidienne, nombres premiers et théorème fondamental.

**I. Multiples et diviseurs**

1. **Définition.** Soient $a, b \in \mathbb{N}$. On dit que $a$ divise $b$ (ou que $b$ est un multiple de $a$) s'il existe $k \in \mathbb{N}$ tel que $b = ka$. Notation $a \mid b$. Remarques : tout entier divise $0$ ; $0$ ne divise que $0$.
2. **Propriétés.** Réflexivité, transitivité ; si $a \mid b$ et $a \mid c$, alors $a \mid (mb + nc)$ pour tous $m, n \in \mathbb{N}$ ; si $a \mid b$ et $b \neq 0$, alors $a \leq b$.
3. **Exemple.** Liste des diviseurs de $60$ : $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$, appariés en $d$ et $\frac{60}{d}$.
4. **Critères de divisibilité** par 2, 5, 10 (dernier chiffre), par 3 et 9 (somme des chiffres) ([[criteres-divisibilite]]). Démonstration pour 9 : $10^k - 1 = 99\ldots9$ est divisible par 9, donc $n = \sum a_k 10^k$ et $\sum a_k$ diffèrent d'un multiple de 9.
5. **Théorème (division euclidienne).** Pour $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$, il existe un unique couple $(q, r) \in \mathbb{N}^2$ tel que $a = bq + r$ et $0 \leq r < b$ ([[divisibilite-division-euclidienne]]). Alors $b \mid a$ si et seulement si $r = 0$.

**II. Nombres premiers**

1. **Définition.** Un entier naturel est premier s'il admet exactement deux diviseurs : $1$ et lui-même. Donc $1$ n'est pas premier.
2. **Propriété.** Tout entier $n \geq 2$ admet un diviseur premier : son plus petit diviseur supérieur ou égal à 2.
3. **Propriété.** Si $n \geq 2$ n'est pas premier, il admet un diviseur premier $p$ tel que $p^2 \leq n$. Application : $221$ n'a pas de diviseur premier parmi $2, 3, 5, 7, 11$, mais $13 \mid 221$ ($221 = 13 \times 17$) ; $211$ n'est divisible par aucun premier $p \leq 14$, donc $211$ est premier.
4. **Crible d'Ératosthène** et programme Python de test de primalité ([[algorithmes-arithmetiques]]).
5. **Théorème (Euclide).** Il existe une infinité de nombres premiers ([[nombres-premiers]]).

**III. Décomposition en produit de facteurs premiers**

1. **Théorème fondamental.** Tout entier $n \geq 2$ s'écrit comme produit de nombres premiers, de façon unique à l'ordre près ([[decomposition-facteurs-premiers]]). Existence par récurrence forte ; unicité grâce au lemme d'Euclide ($p$ premier, $p \mid ab \Rightarrow p \mid a$ ou $p \mid b$), admise au collège.
2. **Application : nombre de diviseurs.** Si $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$, les diviseurs de $n$ sont les $p_1^{\beta_1} \cdots p_k^{\beta_k}$ avec $0 \leq \beta_i \leq \alpha_i$ ; il y en a $(\alpha_1 + 1) \cdots (\alpha_k + 1)$. Pour $60 = 2^2 \times 3 \times 5$ : $3 \times 2 \times 2 = 12$.
3. **Application (cycle 4) : problème de partage.** « Avec 84 billes rouges et 126 billes bleues, on veut faire le plus grand nombre possible de sachets identiques en utilisant toutes les billes. » $84 = 2^2 \times 3 \times 7$, $126 = 2 \times 3^2 \times 7$ : 42 sachets de 2 rouges et 3 bleues.
4. **Application : simplification de fractions et carrés.** Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition sont pairs ; conséquence : $\sqrt{n}$ est rationnel seulement si $n$ est un carré.

**Développements proposés.**
- (a) Existence et unicité de la division euclidienne : existence avec $q$ le plus grand entier tel que $bq \leq a$ (il existe car l'ensemble de ces entiers est non vide, contient $0$, et est majoré par $a$), puis $r = a - bq$ ; unicité par soustraction de deux écritures.
- (b) Infinitude des nombres premiers, avec la propriété II.2 démontrée.
- (c) Existence de la décomposition par récurrence forte, et nombre de diviseurs.
- (d) Critère de divisibilité par 9 (ou par 3) et sa démonstration.

## Questions du jury
1. Pourquoi $1$ n'est-il pas considéré comme un nombre premier ?
2. Démontrez que le plus petit diviseur supérieur ou égal à 2 d'un entier $n \geq 2$ est premier.
3. Démontrez l'unicité de la décomposition en facteurs premiers. Où utilisez-vous le lemme d'Euclide ?
4. Écrivez la division euclidienne de $-17$ par $5$. Comment l'étendre à $\mathbb{Z}$ ?
5. Comment montrer qu'il existe une infinité de nombres premiers de la forme $4k + 3$ ?
6. Combien d'étapes votre algorithme de test de primalité effectue-t-il au plus pour un entier $n$ ?
7. Un élève de troisième pense que $91$ est premier. Comment l'aider à vérifier ?
8. Le nombre $2^{11} - 1$ est-il premier ?
9. Quelle différence faites-vous entre « $a$ divise $b$ » et « $a$ divisé par $b$ » ? Comment éviter la confusion chez les élèves ?
10. Pourquoi la condition $p^2 \leq n$ suffit-elle dans le test de primalité ?

## Erreurs fréquentes
- Définir la division euclidienne sans hypothèse $b \neq 0$ ni condition $0 \leq r < b$, ou sans savoir justifier l'existence.
- Dire que $1$ est premier, ou que $2$ n'est pas premier car pair.
- Affirmer l'unicité de la décomposition sans savoir la démontrer.
- Confondre « $p_1 \cdots p_k + 1$ a un diviseur premier hors de la liste » et « $p_1 \cdots p_k + 1$ est premier ».
- Déborder sur le PGCD et les congruences au détriment des nombres premiers.
