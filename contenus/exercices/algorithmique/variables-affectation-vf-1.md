---
id: variables-affectation-vf-1
type: vrai-faux
titre: "Affectation simultanée ou successive"
notions: [variables-affectation]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [affectations-simultanees]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : quelles que soient les valeurs entières initiales de `a` et `b`, les deux programmes suivants donnent les mêmes valeurs finales à `a` et à `b`.

Programme A :

```python
a, b = b, a + b
```

Programme B :

```python
a = b
b = a + b
```

## Indices
1. Teste avec `a = 1` et `b = 2`.
2. Dans le programme A, le membre de droite est évalué en entier avant toute affectation.

## Étape clé
Dans le programme B, la seconde ligne utilise la nouvelle valeur de `a`.

## Corrigé
**Faux.** Avec `a = 1` et `b = 2` :
- programme A : on évalue $(2, 1 + 2) = (2, 3)$, puis `a` vaut 2 et `b` vaut 3 ;
- programme B : `a` vaut 2, puis `b` vaut $2 + 2 = 4$.

Le programme B calcule `b = 2 * b` ; le programme A est celui qui fait avancer la suite de Fibonacci d'un rang.

## Erreurs fréquentes
- Croire que la virgule et le saut de ligne jouent le même rôle.
- Conclure « vrai » après un seul test où les résultats coïncident par hasard : c'est le cas exactement quand `a` et `b` sont égaux.
