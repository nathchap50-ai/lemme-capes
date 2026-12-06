---
id: petit-theoreme-fermat-demo-1
type: demonstration
titre: "n⁵ − n est divisible par 30"
notions: [petit-theoreme-fermat]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [critere-produit-non-premiers]
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tout $n \in \mathbb{Z}$, $30$ divise $n^5 - n$.

## Indices
1. $30 = 2 \times 3 \times 5$, trois premiers distincts.
2. Utilise la forme $a^p \equiv a \pmod p$, valable pour tout entier $a$.
3. Pour $p = 3$ : $n^5 = n^3 \times n^2$. Pour $p = 2$ : $n^2 \equiv n$.

## Étape clé
Utiliser la forme « $a^p \equiv a$ », qui ne demande pas $p \nmid a$, puis recombiner trois divisibilités par des premiers distincts.

## Corrigé
Soit $n \in \mathbb{Z}$.

- **Modulo 5.** Par Fermat ($5$ premier), $n^5 \equiv n \pmod 5$, donc $5 \mid n^5 - n$.
- **Modulo 3.** $n^3 \equiv n \pmod 3$, donc $n^5 = n^3 \times n^2 \equiv n \times n^2 = n^3 \equiv n \pmod 3$.
- **Modulo 2.** $n^2 \equiv n \pmod 2$, donc $n^4 = (n^2)^2 \equiv n^2 \equiv n$ et $n^5 \equiv n^2 \equiv n \pmod 2$.

Ainsi $2$, $3$ et $5$ divisent $n^5 - n$. Ils sont premiers entre eux deux à deux, donc leur produit $30$ divise $n^5 - n$ (lemme de Gauss appliqué deux fois : $6 \mid n^5 - n$, puis $\operatorname{pgcd}(6, 5) = 1$).

## Erreurs fréquentes
- Utiliser $n^4 \equiv 1 \pmod 5$ sans traiter le cas $5 \mid n$ : la forme $n^5 \equiv n$ évite cette distinction.
- Conclure « $2$, $3$, $5$ divisent, donc $30$ divise » sans invoquer que ces nombres sont premiers entre eux.
