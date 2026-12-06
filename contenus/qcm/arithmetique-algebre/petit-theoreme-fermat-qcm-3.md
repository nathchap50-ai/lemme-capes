---
id: petit-theoreme-fermat-qcm-3
notions: [petit-theoreme-fermat, ordre-element-lagrange]
geste: rappeler
difficulte: 3
duree: 2
confusions: [exposant-donne-ordre]
origine: lemme
relecture: a-relire
---

## Question
Soit $p$ premier et $a$ un entier non divisible par $p$. Que peut-on dire de l'ordre $d$ de $a$ modulo $p$ (le plus petit $d \geq 1$ tel que $a^d \equiv 1 \pmod p$) ?

## Choix
- [x] $d$ divise $p - 1$.
  > Juste : $a^{p-1} \equiv 1$, et l'ensemble des $k$ tels que $a^k \equiv 1$ est formé des multiples de $d$.
- [ ] $d = p - 1$.
  > Faux : modulo $7$, $2^3 = 8 \equiv 1$, donc $2$ est d'ordre $3$.
- [ ] $d$ divise $p$.
  > Faux : $d \leq p - 1$ et $d$ divise $p - 1$ ; il ne divise $p$ que si $d = 1$.
- [ ] $d$ est premier.
  > Faux : modulo $5$, $2$ est d'ordre $4$.
