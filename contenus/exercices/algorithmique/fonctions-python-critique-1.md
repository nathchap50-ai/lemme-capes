---
id: fonctions-python-critique-1
type: critique
titre: "Une moyenne affichée mais pas renvoyée"
notions: [fonctions-python]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [print-au-lieu-de-return]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève écrit le programme suivant et explique ce qu'il fait. Trouve la ligne fautive de son explication et corrige la fonction.

```python
def moyenne(a, b):
    print((a + b) / 2)

m = moyenne(12, 15)
ecart = m - 12
```

## Raisonnement
1. L'appel `moyenne(12, 15)` calcule $\frac{12 + 15}{2} = 13{,}5$.
2. Cette valeur est affichée à l'écran.
3. La variable `m` reçoit donc la valeur $13{,}5$.
4. Enfin, `ecart` vaut $13{,}5 - 12 = 1{,}5$.

## Indices
1. La fonction contient-elle un `return` ?
2. Que renvoie une fonction sans `return` ?

## Étape clé
Afficher une valeur ne la renvoie pas.

## Corrigé
**La ligne 3 est fausse.** La fonction n'a pas de `return` : elle renvoie `None`, donc `m` vaut `None`. La dernière ligne provoque une erreur, car on ne peut pas soustraire 12 à `None`.

Correction :

```python
def moyenne(a, b):
    return (a + b) / 2
```

Si l'on veut aussi l'afficher, on écrit `print(m)` dans le programme principal.

## Erreurs fréquentes
- Accuser la ligne 2 : la valeur est bien affichée.
- Ajouter `return` après un `print` sans supprimer l'affichage : ce n'est pas faux, mais la fonction mélange calcul et affichage.
