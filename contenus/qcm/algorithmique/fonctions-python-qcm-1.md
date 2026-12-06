---
id: fonctions-python-qcm-1
notions: [fonctions-python]
geste: rappeler
difficulte: 1
duree: 2
confusions: [print-au-lieu-de-return]
origine: lemme
relecture: a-relire
---

## Question
On exécute le programme suivant. Quelles affirmations sont vraies ?

```python
def carre(x):
    print(x * x)

y = carre(3)
```

## Choix
- [x] Le programme affiche 9.
  > L'appel exécute `print(x * x)` avec `x` valant 3.
- [x] `y` vaut `None`.
  > La fonction n'a pas de `return` : elle renvoie `None`.
- [ ] `y` vaut 9.
  > Afficher n'est pas renvoyer : il faudrait `return x * x`.
- [ ] `carre(3) + 1` vaut 10.
  > `carre(3)` vaut `None`, et `None + 1` provoque une erreur.
