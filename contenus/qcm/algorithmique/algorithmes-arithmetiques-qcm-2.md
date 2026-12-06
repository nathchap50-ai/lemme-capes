---
id: algorithmes-arithmetiques-qcm-2
notions: [algorithmes-arithmetiques]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [borne-stricte-primalite]
origine: lemme
relecture: a-relire
---

## Question
Un élève a écrit ce test de primalité. Pour quels entiers renvoie-t-il un résultat faux ?

```python
def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d < n:
        if n % d == 0:
            return False
        d = d + 1
    return True
```

## Choix
- [x] 4
  > $2 \times 2 < 4$ est faux : la boucle n'est jamais exécutée et la fonction renvoie `True`.
- [x] 9
  > La boucle teste $d = 2$ ; pour $d = 3$, $9 < 9$ est faux. Le diviseur 3 n'est jamais testé.
- [ ] 15
  > $d = 2$ puis $d = 3$ sont testés ($9 < 15$) et 3 divise 15 : la fonction renvoie `False`, ce qui est juste.
- [ ] 2
  > La boucle n'est pas exécutée et la fonction renvoie `True` : 2 est bien premier.
- [x] 25
  > Les diviseurs 2, 3, 4 sont testés, pas 5 : la fonction renvoie `True`.
