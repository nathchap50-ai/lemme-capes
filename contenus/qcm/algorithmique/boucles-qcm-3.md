---
id: boucles-qcm-3
notions: [boucles]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Dans le programme suivant, $n$ est un entier naturel. Quelles propriétés sont des invariants de la boucle, c'est-à-dire vraies avant la boucle et conservées par chaque passage ?

```python
p = 1
for k in range(n):
    p = 2 * p
```

## Choix
- [x] Après $j$ passages, `p` vaut $2^j$.
  > Vrai pour $j = 0$ ($p = 1$), et si $p = 2^j$, le passage suivant donne $2^{j+1}$. À la sortie, `p` vaut $2^n$.
- [x] `p` est strictement positif.
  > Vrai au départ et conservé par la multiplication par 2. C'est un invariant, mais il ne dit pas ce que calcule la boucle.
- [ ] `p` est pair.
  > Faux avant la boucle : `p` vaut 1.
- [ ] `p` vaut $2^n$.
  > C'est le résultat attendu à la sortie, pas un invariant : c'est faux avant la boucle dès que $n \geq 1$.
