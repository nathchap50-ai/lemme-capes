---
id: congruences-qcm-2
notions: [congruences]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [simplifier-congruence]
origine: lemme
relecture: a-relire
---

## Question
Quelles implications sont vraies pour tous $a, b \in \mathbb{Z}$ ?

## Choix
- [x] Si $a \equiv b \pmod{10}$, alors $a^2 \equiv b^2 \pmod{10}$.
  > Juste : compatibilité de la congruence avec le produit.
- [ ] Si $a^2 \equiv b^2 \pmod 8$, alors $a \equiv b$ ou $a \equiv -b \pmod 8$.
  > Faux : $1^2 \equiv 3^2 \pmod 8$ ($9 \equiv 1$), mais $1 \not\equiv \pm 3 \pmod 8$ : $8$ divise $a^2 - b^2 = (a - b)(a + b)$ sans diviser aucun des deux facteurs.
- [x] Si $3a \equiv 3b \pmod 7$, alors $a \equiv b \pmod 7$.
  > Juste : $\operatorname{pgcd}(3, 7) = 1$, on peut simplifier par $3$.
- [ ] Si $3a \equiv 3b \pmod 6$, alors $a \equiv b \pmod 6$.
  > Faux : $3 \times 0 \equiv 3 \times 2 \pmod 6$, mais $0 \not\equiv 2 \pmod 6$. On obtient seulement $a \equiv b \pmod 2$.
