---
id: graphes-parcours-demo-1
type: demonstration
titre: "Le lemme des poignées de main"
notions: [graphes-parcours]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $G = (S, A)$ un graphe simple fini.

1. Démontre que $\sum_{x \in S} \deg(x) = 2\,|A|$.
2. En déduis que le nombre de sommets de degré impair est pair.
3. Neuf personnes peuvent-elles se serrer la main de sorte que chacune serre la main d'exactement trois autres ?

## Indices
1. Compte les couples $(x, a)$ où $x$ est un sommet et $a$ une arête contenant $x$, de deux façons.
2. Sépare la somme des degrés selon la parité des degrés.
3. Modélise par un graphe : sommets = personnes, arêtes = poignées de main.

## Étape clé
Un double comptage : chaque arête contient exactement deux sommets.

## Corrigé
1. Comptons les couples $(x, a)$ avec $x \in S$, $a \in A$ et $x \in a$. Pour un sommet $x$ fixé, il y en a $\deg(x)$ : au total $\sum_{x \in S} \deg(x)$. Pour une arête $a$ fixée, il y en a 2, car $a$ a deux extrémités distinctes : au total $2\,|A|$. Les deux nombres sont égaux.
2. Notons $I$ l'ensemble des sommets de degré impair et $P$ celui des sommets de degré pair. Alors $\sum_{x \in I} \deg(x) = 2\,|A| - \sum_{x \in P} \deg(x)$ est pair. Une somme de $|I|$ nombres impairs a la parité de $|I|$, donc $|I|$ est pair.
3. Non. Le graphe aurait neuf sommets de degré 3, soit un nombre impair de sommets de degré impair, ce qui contredit la question 2 (la somme des degrés vaudrait 27, impaire).

## Erreurs fréquentes
- Affirmer que chaque sommet est compté deux fois : ce sont les **arêtes** qui sont comptées deux fois.
- Conclure en 3 par un essai de construction infructueux, au lieu d'un argument de parité.
