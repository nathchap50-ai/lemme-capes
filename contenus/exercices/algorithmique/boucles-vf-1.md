---
id: boucles-vf-1
type: vrai-faux
titre: "Une boucle qui vise 1 en ajoutant 0,1"
notions: [boucles]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [egalite-flottants]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : le programme suivant s'arrête après 10 passages.

```python
x = 0
while x != 1:
    x = x + 0.1
```

## Indices
1. Le nombre $0{,}1$ a-t-il une écriture binaire finie ?
2. Si `x` ne prend jamais exactement la valeur 1, que se passe-t-il après le dixième passage ?

## Étape clé
En flottants, ajouter dix fois `0.1` à 0 ne donne pas exactement 1.

## Corrigé
**Faux.** $0{,}1$ n'a pas d'écriture binaire finie : `0.1` est une valeur approchée, et les additions successives accumulent les arrondis. Après dix passages, `x` vaut `0.9999999999999999` et non `1`. La condition `x != 1` reste vraie ; ensuite `x` dépasse 1 et ne revient jamais à 1 : la boucle ne s'arrête pas.

Version sûre : remplacer la condition par `while x < 1 - 1e-9:`, ou mieux, compter les passages avec un entier (`for k in range(10):`).

## Erreurs fréquentes
- Raisonner comme si les flottants étaient des décimaux exacts.
- Penser qu'un test `!=` sur des flottants est aussi sûr qu'un test `<`.
