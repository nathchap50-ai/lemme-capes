---
id: instructions-conditionnelles-qcm-3
notions: [instructions-conditionnelles]
geste: appliquer
difficulte: 1
duree: 3
confusions: [indentation-bloc]
origine: lemme
relecture: a-relire
---

## Question
Que vaut `s` à la fin de ce programme ?

```python
s = 0
for i in range(1, 7):
    if i % 3 == 0:
        s = s + i
s = s + 1
```

## Choix
- [x] 10
  > Les valeurs de `i` multiples de 3 sont 3 et 6, donc `s` vaut 9 à la sortie de la boucle ; la dernière ligne, hors de la boucle, ajoute 1 une seule fois.
- [ ] 9
  > La dernière ligne est exécutée après la boucle : elle ajoute 1.
- [ ] 15
  > Ce serait le cas si `s = s + 1` était dans la boucle (indentée comme le `if`) : 9 plus 6 passages.
- [ ] 11
  > Ce serait le cas si `s = s + 1` était dans le bloc du `if` : $3 + 1 + 6 + 1$.
