---
id: algorithmes-suites-qcm-1
notions: [algorithmes-suites]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que renvoie `terme(3)` ?

```python
def terme(n):
    u = 2
    for k in range(n):
        u = 0.5 * u + 3
    return u
```

## Choix
- [x] 5,5
  > Trois passages : $u_1 = 4$, $u_2 = 5$, $u_3 = 5{,}5$.
- [ ] 5
  > C'est $u_2$ : `range(3)` donne bien trois passages.
- [ ] 5,75
  > C'est $u_4$ : un passage de trop.
- [ ] 6
  > C'est la limite de la suite, que l'on n'atteint jamais.
