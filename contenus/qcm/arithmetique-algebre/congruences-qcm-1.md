---
id: congruences-qcm-1
notions: [congruences]
geste: appliquer
difficulte: 2
duree: 3
confusions: [exposant-reduit-modulo-n]
origine: lemme
relecture: a-relire
---

## Question
Quel est le reste de la division euclidienne de $5^{2026}$ par $7$ ?

## Choix
- [x] $2$
  > Juste : $5^3 = 125 = 7 \times 17 + 6 \equiv -1$, donc $5^6 \equiv 1 \pmod 7$. Comme $2026 = 6 \times 337 + 4$, $5^{2026} \equiv 5^4 = 625 = 7 \times 89 + 2 \equiv 2$.
- [ ] $6$
  > Faux : c'est $5^3$, obtenu en réduisant l'exposant modulo $7$ ($2026 \equiv 3 \pmod 7$). L'exposant se réduit modulo $6$ ici, pas modulo $7$.
- [ ] $1$
  > Faux : $5^{2026} \equiv 1$ exigerait que $6$ divise $2026$, ce qui est faux.
- [ ] $4$
  > Faux : c'est $5^2 = 25 \equiv 4$ ; le reste de $2026$ modulo $6$ est $4$, pas $2$.
