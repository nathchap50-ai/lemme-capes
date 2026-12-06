---
id: instructions-conditionnelles-vf-1
type: vrai-faux
titre: "Deux if ou un elif ?"
notions: [instructions-conditionnelles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout nombre `x`, les deux fonctions suivantes renvoient la même valeur.

```python
def signe1(x):
    s = 0
    if x > 0:
        s = 1
    if x < 0:
        s = -1
    return s

def signe2(x):
    if x > 0:
        return 1
    elif x < 0:
        return -1
    else:
        return 0
```

## Indices
1. Les conditions `x > 0` et `x < 0` peuvent-elles être vraies en même temps ?
2. Dans `signe1`, le premier bloc modifie-t-il `x` ?

## Étape clé
Comme les deux conditions s'excluent et que le premier bloc ne modifie pas `x`, deux `if` successifs se comportent comme un `if … elif`.

## Corrigé
**Vrai.** Distinguons trois cas.
- Si $x > 0$ : dans `signe1`, le premier test met `s` à 1 et le second est faux ; `signe2` renvoie 1.
- Si $x < 0$ : le premier test est faux, le second met `s` à $-1$ ; `signe2` renvoie $-1$.
- Si $x = 0$ : les deux tests sont faux, `s` reste à 0 ; `signe2` renvoie 0.

Attention : ce n'est plus vrai si le premier bloc modifie la variable testée. Avec `if x > 0: x = x - 5` suivi de `if x < 0: ...`, une valeur comme $x = 2$ passerait dans les deux blocs.

## Erreurs fréquentes
- Affirmer que deux `if` et un `if … elif` sont toujours interchangeables.
- Oublier le cas $x = 0$.
