---
id: raisonnement-par-recurrence
titre: "Raisonnement par récurrence"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[types-de-raisonnement]]"]
ouvre_sur: ["[[entiers-naturels]]", "[[suites-generalites]]", "[[formule-du-binome]]"]
voir_aussi: ["[[suites-recurrentes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Récurrence simple.** Soit $n_0 \in \mathbb{N}$ et, pour tout entier $n \geq n_0$, une assertion $P(n)$. Si

- (initialisation) $P(n_0)$ est vraie,
- (hérédité) pour tout entier $n \geq n_0$, $P(n) \Rightarrow P(n+1)$,

alors $P(n)$ est vraie pour tout entier $n \geq n_0$.

**Récurrence forte.** Si $P(n_0)$ est vraie et si, pour tout $n \geq n_0$, « $P(k)$ vraie pour tout $k \in \llbracket n_0, n\rrbracket$ » implique $P(n+1)$, alors $P(n)$ est vraie pour tout $n \geq n_0$.

**Récurrence double** (utile pour les suites définies par deux termes) : si $P(n_0)$ et $P(n_0+1)$ sont vraies et si, pour tout $n \geq n_0$, ($P(n)$ et $P(n+1)$) implique $P(n+2)$, la conclusion est la même.

Ces principes découlent du fait que toute partie non vide de $\mathbb{N}$ admet un plus petit élément (voir [[entiers-naturels]]).

Au lycée, la récurrence simple est au programme de terminale (spécialité), principalement pour les suites, les inégalités et les sommes.

## Exemples et contre-exemples

- Pour tout entier $k \geq 4$, $k! > 2^k$ : $4! = 24 > 16$, et si $k! > 2^k$ avec $k \geq 4$, alors $(k+1)! = (k+1)\,k! > 2 \cdot 2^k = 2^{k+1}$ car $k+1 > 2$.
- L'initialisation est indispensable : $P(n)$ : « $9$ divise $10^n + 1$ » est héréditaire, car $10^{n+1} + 1 = 10\,(10^n+1) - 9$, mais elle est fausse pour tout $n$ ($10^n + 1$ a pour reste $2$ dans la division par $9$).

## Erreurs classiques

- Écrire l'hérédité sous la forme « supposons $P(n)$ vraie pour tout $n$ » : c'est supposer ce qu'on veut démontrer. On fixe **un** entier $n \geq n_0$ tel que $P(n)$ soit vraie.
- Énoncer $P(n)$ avec un quantificateur sur $n$ à l'intérieur (« $P(n)$ : pour tout $n$, $u_n \geq 0$ »).
- Une hérédité qui ne fonctionne pas pour la première valeur de $n$ (paradoxe « tous les chevaux ont la même couleur » : le passage de $1$ à $2$ échoue).
- Recourir à une récurrence là où un calcul direct suffit, ou remplacer l'hérédité par « et ainsi de suite » : les deux rapports 2026 le relèvent.

## À l'oral

Bac+5 : leçons 42 (types de raisonnement), 28 et 29 (suites). Bac+3 : souvent mobilisée dans l'exercice ; le jury attend une rédaction complète (assertion $P(n)$ nommée, initialisation, hérédité, conclusion).
