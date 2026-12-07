---
id: fractions-et-rationnels-calcul-1
type: calcul
titre: "Priorités opératoires, puis développement décimal périodique"
notions: [fractions-et-rationnels]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [somme-fractions-terme-a-terme]
reponse: '-\frac{1}{6}\ ;\ \frac{13}{55}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Calcule et donne sous forme irréductible :
$$
A = \frac{1}{2} - \frac{5}{6} \div \left(1 + \frac{1}{4}\right).
$$

2. Le nombre $x = 0{,}2363636\ldots$ a un développement décimal dont le bloc $36$ se répète indéfiniment. Écris $x$ sous forme de fraction irréductible, puis justifie sans poser de division que $x$ n'est pas décimal.
## Indices
1. Commence par la parenthèse.
2. Diviser par une fraction non nulle, c'est multiplier par son inverse.
3. La division est prioritaire sur la soustraction.
4. Multiplie $x$ par $1000$ et par $10$ : les deux nombres ont la même partie après la virgule.

## Étape clé
Respecter les priorités : calculer $\frac{5}{6} \div \frac{5}{4}$ avant la soustraction.

## Corrigé
**1.** $1 + \frac{1}{4} = \frac{5}{4}$, puis
$$
\frac{5}{6} \div \frac{5}{4} = \frac{5}{6} \times \frac{4}{5} = \frac{20}{30} = \frac{2}{3}.
$$
Donc
$$
A = \frac{1}{2} - \frac{2}{3} = \frac{3}{6} - \frac{4}{6} = -\frac{1}{6}.
$$

**2.** $1000x = 236{,}3636\ldots$ et $10x = 2{,}3636\ldots$ ont la même partie décimale, donc
$$
990x = 236 - 2 = 234, \qquad x = \frac{234}{990} = \frac{13}{55}.
$$
La fraction $\frac{13}{55}$ est irréductible et $55 = 5 \times 11$. Si $\frac{13}{55} = \frac{a}{10^k}$ avec $a$ entier, alors $13 \times 10^k = 55a$, donc $11$ divise $13 \times 10^k$ ; or $11$ est premier et ne divise ni $13$ ni $10$, contradiction. Plus généralement, une fraction irréductible $\frac{p}{q}$ est décimale si et seulement si $q$ n'a pas d'autre facteur premier que $2$ et $5$ ; le même calcul montre que tout développement décimal périodique à partir d'un certain rang représente un rationnel.

## Erreurs fréquentes
- Effectuer la soustraction en premier : $\left(\frac{1}{2} - \frac{5}{6}\right) \div \frac{5}{4} = -\frac{4}{15}$, ce qui est faux.
- Diviser numérateurs et dénominateurs entre eux sans passer par l'inverse.
- Écrire $1 + \frac{1}{4} = \frac{2}{5}$ (somme terme à terme).
