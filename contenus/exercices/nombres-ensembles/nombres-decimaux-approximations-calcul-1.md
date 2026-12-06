---
id: nombres-decimaux-approximations-calcul-1
type: calcul
titre: "D'un développement périodique à une fraction"
notions: [nombres-decimaux-approximations]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: '\frac{47}{22}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $x = 2{,}1363636\ldots$, où le bloc $36$ se répète indéfiniment. Écris $x$ sous forme de fraction irréductible.

## Indices
1. Multiplie $x$ par une puissance de $10$ pour que la partie périodique commence juste après la virgule.
2. Multiplie encore par $100$ (la période a deux chiffres) et soustrais.
3. Simplifie par le PGCD.

## Étape clé
Choisir deux multiples de $x$ qui ont exactement la même partie décimale, pour qu'elle disparaisse à la soustraction.

## Corrigé
$10x = 21{,}363636\ldots$ et $1000x = 2136{,}363636\ldots$ ont la même partie décimale. En soustrayant :
$$
990x = 2136 - 21 = 2115, \qquad x = \frac{2115}{990}.
$$
$\mathrm{PGCD}(2115, 990) = 45$ ($2115 = 45 \times 47$, $990 = 45 \times 22$), donc $x = \dfrac{47}{22}$.

**Contrôle** : $47 = 2 \times 22 + 3$ et $\frac{3}{22} = 0{,}13636\ldots$ Le dénominateur $22 = 2 \times 11$ contient $11$ : $x$ n'est pas décimal, ce qui est cohérent avec un développement illimité.

**Justification de la soustraction.** Les développements infinis sont des sommes de séries convergentes ; on peut aussi écrire $x = 2{,}1 + \frac{36}{1000} \sum_{k \geq 0} 10^{-2k} = 2{,}1 + \frac{36}{1000} \times \frac{100}{99} = \frac{21}{10} + \frac{2}{55} = \frac{47}{22}$.

## Erreurs fréquentes
- Multiplier directement par $100$ : $100x - x$ ne fait pas disparaître la partie décimale, car la période ne commence qu'au deuxième chiffre.
- Ne pas simplifier la fraction.
