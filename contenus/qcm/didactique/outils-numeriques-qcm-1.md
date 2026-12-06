---
id: outils-numeriques-qcm-1
notions: [outils-numeriques]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On considère la fonction Python suivante.

```python
def seuil(S):
    n = 0
    u = 1000
    while u < S:
        u = 1.05 * u
        n = n + 1
    return n
```

Que renvoie `seuil(2000)` ?

## Choix
- [x] $15$
  > Juste : $1000 \times 1{,}05^{14} \approx 1979{,}9 < 2000$ et $1000 \times 1{,}05^{15} \approx 2078{,}9 \geq 2000$.
- [ ] $14$
  > Faux : après $14$ tours, $u \approx 1979{,}9$ est encore inférieur à $2000$, donc la boucle continue.
- [ ] $20$
  > Faux : ce serait le cas d'une croissance linéaire de $50$ par an.
- [ ] La fonction ne s'arrête pas.
  > Faux : la suite géométrique de raison $1{,}05 > 1$ dépasse tout seuil.
