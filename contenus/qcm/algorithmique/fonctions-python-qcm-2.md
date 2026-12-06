---
id: fonctions-python-qcm-2
notions: [fonctions-python]
geste: appliquer
difficulte: 1
duree: 2
confusions: [return-dans-boucle]
origine: lemme
relecture: a-relire
---

## Question
Que renvoie `somme(4)` ?

```python
def somme(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k
        return s
```

## Choix
- [x] 1
  > Le `return` est dans le bloc de la boucle : la fonction s'arrête au premier passage, avec `s` valant 1.
- [ ] 10
  > Ce serait le cas si `return s` était aligné sur le `for`, après la boucle.
- [ ] 4
  > La boucle n'atteint jamais $k = 4$ : elle s'arrête dès $k = 1$.
- [ ] `None`
  > Le `return` est bien exécuté, au premier passage.
