---
id: petit-theoreme-fermat-qcm-1
notions: [petit-theoreme-fermat]
geste: appliquer
difficulte: 2
duree: 3
confusions: [exposant-reduit-modulo-n]
origine: lemme
relecture: a-relire
---

## Question
Quel est le reste de la division euclidienne de $3^{2026}$ par $11$ ?

## Choix
- [x] $3$
  > Juste : $11$ est premier et ne divise pas $3$, donc $3^{10} \equiv 1 \pmod{11}$. Comme $2026 = 10 \times 202 + 6$, $3^{2026} \equiv 3^6 = 729 = 66 \times 11 + 3$.
- [ ] $9$
  > Faux : c'est $3^2$, obtenu en réduisant l'exposant modulo $11$ ($2026 \equiv 2$). L'exposant se réduit modulo $10 = p - 1$.
- [ ] $1$
  > Faux : il faudrait que l'ordre de $3$ modulo $11$ (qui vaut $5$) divise $2026$.
- [ ] $5$
  > Faux : $5$ est l'ordre de $3$ modulo $11$, pas le reste cherché.
