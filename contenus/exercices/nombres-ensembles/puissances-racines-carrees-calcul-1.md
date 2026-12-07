---
id: puissances-racines-carrees-calcul-1
type: calcul
titre: "Simplifier des puissances, compter les chiffres d'une puissance de 2"
notions: [puissances-racines-carrees]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '81\ ;\ 31'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Calcule $A = \dfrac{3^4 \times 9^{-3}}{27^{-2}}$ sans calculatrice.
2. Combien de chiffres l'écriture décimale de $2^{100}$ comporte-t-elle ? Justifie sans calculatrice, à partir de $2^{10} = 1024$.

## Indices
1. Écris $9$ et $27$ comme des puissances de $3$.
2. $(3^2)^{-3} = 3^{-6}$ et $(3^3)^{-2} = 3^{-6}$.
3. Diviser par $3^{-6}$, c'est multiplier par $3^6$.
4. Un entier $N \geq 1$ a $k$ chiffres si et seulement si $10^{k-1} \leq N < 10^k$. Encadre $1024^{10}$ en utilisant $1 + t \leq \mathrm{e}^t$.

## Étape clé
Tout ramener à des puissances d'une même base.

## Corrigé
**1.** $9^{-3} = (3^2)^{-3} = 3^{-6}$ et $27^{-2} = (3^3)^{-2} = 3^{-6}$. Donc
$$
A = \frac{3^4 \times 3^{-6}}{3^{-6}} = 3^{4 - 6 + 6} = 3^4 = 81 .
$$

**2.** $2^{100} = 1024^{10}$. D'un côté $1024 > 10^3$, donc $2^{100} > 10^{30}$. De l'autre, $1024 = 10^3\left(1 + \frac{3}{125}\right) \leq 10^3\left(1 + \frac{1}{40}\right)$ et, comme $1 + t \leq \mathrm{e}^t$,
$$
2^{100} \leq 10^{30}\left(1 + \tfrac{1}{40}\right)^{10} \leq 10^{30}\,\mathrm{e}^{1/4} < 2 \times 10^{30} < 10^{31},
$$
car $\mathrm{e} < 16$. Ainsi $10^{30} < 2^{100} < 10^{31}$ : $2^{100}$ a $31$ chiffres. (Valeur exacte : $2^{100} \approx 1{,}27 \times 10^{30}$.)

## Erreurs fréquentes
- Écrire $(3^2)^{-3} = 3^{-1}$ en ajoutant les exposants.
- Se tromper de signe en divisant par une puissance d'exposant négatif.
