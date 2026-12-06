---
id: fonctions-python-qcm-3
notions: [fonctions-python]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que valent `x` et `y` à la fin de ce programme ?

```python
x = 10

def f(x):
    x = x + 1
    return x

y = f(3)
```

## Choix
- [x] `x` vaut 10 et `y` vaut 4.
  > Dans la fonction, `x` est le paramètre, une variable locale qui vaut 3 lors de l'appel. Le `x` du programme principal n'est pas modifié.
- [ ] `x` vaut 11 et `y` vaut 11.
  > Le paramètre `x` n'est pas le `x` du programme principal.
- [ ] `x` vaut 4 et `y` vaut 4.
  > Les modifications d'une variable locale ne sortent pas de la fonction.
- [ ] `x` vaut 10 et `y` vaut 11.
  > L'appel `f(3)` donne au paramètre la valeur 3, pas 10.
