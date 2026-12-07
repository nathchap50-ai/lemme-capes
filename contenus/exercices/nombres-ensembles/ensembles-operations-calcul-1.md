---
id: ensembles-operations-calcul-1
type: calcul
titre: "Compter les couples de parties emboîtées"
notions: [cardinal-ensemble-fini, ensembles-operations]
utilise: [formule-du-binome]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '243'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un ensemble à $5$ éléments. Combien y a-t-il de couples $(A, B)$ de parties de $E$ tels que $A \subset B$ ?

## Indices
1. Commence par un ensemble à $1$ élément, puis à $2$ éléments, en dressant la liste.
2. Pour chaque élément $x$ de $E$, combien de situations possibles vis-à-vis de $A$ et $B$ lorsque $A \subset B$ ?
3. Ces choix sont indépendants d'un élément à l'autre.

## Étape clé
Coder un couple $(A, B)$ avec $A \subset B$ par le choix, pour chaque élément, d'une situation parmi trois : dans $A$, dans $B \setminus A$, hors de $B$.

## Corrigé
Un couple $(A, B)$ de parties de $E$ avec $A \subset B$ est déterminé par la situation de chaque élément $x \in E$, qui est exactement l'une des trois suivantes : $x \in A$ (donc $x \in B$), $x \in B \setminus A$, ou $x \notin B$. Réciproquement, tout choix d'une situation pour chaque élément définit un unique couple $(A, B)$ avec $A \subset B$.

On a donc une bijection entre ces couples et les applications de $E$ dans un ensemble à $3$ éléments, au nombre de $3^5$. Il y a
$$
3^5 = 243
$$
couples.

**Contrôle** pour $E = \{x\}$ : les couples sont $(\varnothing, \varnothing)$, $(\varnothing, \{x\})$, $(\{x\}, \{x\})$, soit $3 = 3^1$.

**Autre méthode.** On choisit d'abord $B$ à $k$ éléments, puis $A \subset B$ : $\sum_{k=0}^{5} \binom{5}{k} 2^k = (1 + 2)^5$ par la formule du binôme.

## Erreurs fréquentes
- Répondre $2^5 \times 2^5 = 1024$ : c'est le nombre de couples de parties, sans la condition $A \subset B$.
- Oublier les cas $A = \varnothing$ ou $A = B$.
