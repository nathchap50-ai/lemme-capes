---
id: boucles-qcm-2
notions: [boucles]
geste: appliquer
difficulte: 2
duree: 4
confusions: [condition-arret-au-lieu-de-negation]
origine: lemme
relecture: a-relire
---

## Question
On cherche le plus petit entier $n$ tel que $3^n \geq 729$ (c'est $n = 6$). Quelle ligne faut-il écrire à la place des pointillés pour que `n` contienne cette valeur à la fin ?

```python
n = 0
.......
    n = n + 1
```

## Choix
- [x] `while 3 ** n < 729:`
  > On continue tant que la condition d'arrêt $3^n \geq 729$ est fausse. La boucle s'arrête pour $n = 6$, car $3^6 = 729$.
- [ ] `while 3 ** n <= 729:`
  > Pour $n = 6$, $729 \leq 729$ est vrai : la boucle continue et `n` vaut 7 à la fin.
- [ ] `while 3 ** n >= 729:`
  > C'est la condition d'arrêt, pas sa négation : elle est fausse pour $n = 0$, la boucle n'est jamais exécutée et `n` vaut 0.
- [ ] `while 3 ** n > 729:`
  > Elle est fausse dès $n = 0$ : `n` vaut 0 à la fin.
