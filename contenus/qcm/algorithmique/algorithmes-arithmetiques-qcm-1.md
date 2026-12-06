---
id: algorithmes-arithmetiques-qcm-1
notions: [algorithmes-arithmetiques]
geste: appliquer
difficulte: 2
duree: 4
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Avec la fonction suivante, que se passe-t-il lors de l'appel `pgcd(36, 84)` ?

```python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

## Choix
- [x] La fonction renvoie 12 après 3 passages dans la boucle.
  > Les couples successifs sont $(36, 84)$, $(84, 36)$, $(36, 12)$, $(12, 0)$ : trois passages, puis la fonction renvoie 12.
- [ ] La fonction provoque une erreur, car $a < b$.
  > Si $a < b$, le reste de $a$ par $b$ est $a$ : le premier passage échange simplement les deux nombres.
- [ ] La fonction renvoie 12 après 2 passages dans la boucle.
  > C'est le cas pour `pgcd(84, 36)` ; ici un passage de plus sert à échanger les nombres.
- [ ] La fonction renvoie 6.
  > $84 = 2^2 \times 3 \times 7$ et $36 = 2^2 \times 3^2$ : le PGCD est $2^2 \times 3 = 12$.
