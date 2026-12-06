---
id: nombres-irrationnels-demo-1
type: demonstration
titre: "Irrationalité de √3"
notions: [nombres-irrationnels]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que pour tout entier $a$, si $3$ divise $a^2$, alors $3$ divise $a$.
2. En déduire que $\sqrt{3}$ est irrationnel.

## Indices
1. Pour 1, raisonne par contraposée : si $a$ n'est pas multiple de $3$, son reste dans la division par $3$ vaut $1$ ou $2$.
2. Calcule $a^2$ dans chacun des deux cas.
3. Pour 2, suppose $\sqrt{3} = \frac{a}{b}$ avec $a$ et $b$ premiers entre eux.

## Étape clé
La disjonction de cas sur le reste modulo $3$, qui donne la contraposée de la question 1.

## Corrigé
**1. Par contraposée.** Supposons que $3$ ne divise pas $a$ : $a = 3k + 1$ ou $a = 3k + 2$, avec $k \in \mathbb{Z}$.

- Si $a = 3k + 1$, $a^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$.
- Si $a = 3k + 2$, $a^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$.

Dans les deux cas, $a^2$ a pour reste $1$ : $3$ ne divise pas $a^2$.

**2. Par l'absurde.** Supposons $\sqrt{3} = \frac{a}{b}$ avec $a, b \in \mathbb{N}^*$ premiers entre eux (forme irréductible, qui existe). Alors $a^2 = 3b^2$, donc $3 \mid a^2$, donc $3 \mid a$ par 1. Écrivons $a = 3a'$ : $9a'^2 = 3b^2$, soit $b^2 = 3a'^2$, donc $3 \mid b^2$ et $3 \mid b$. Ainsi $3$ divise $a$ et $b$, ce qui contredit $a \wedge b = 1$. Donc $\sqrt{3} \notin \mathbb{Q}$.

## Erreurs fréquentes
- Écrire « $a^2$ multiple de $3$, donc $a$ multiple de $3$ » sans justification.
- Recopier la preuve de $\sqrt{2}$ avec « pair » : il s'agit ici de divisibilité par $3$, pas de parité.
- Oublier de supposer la fraction irréductible.
