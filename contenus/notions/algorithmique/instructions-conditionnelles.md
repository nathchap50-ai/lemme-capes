---
id: instructions-conditionnelles
titre: "Instructions conditionnelles"
domaine: algorithmique
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-affectation]]"]
ouvre_sur: ["[[boucles]]"]
voir_aussi: ["[[logique-connecteurs]]", "[[negation-contraposee]]", "[[fonctions-python]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **instruction conditionnelle** exécute un bloc d'instructions seulement si une **condition** (expression booléenne, de valeur `True` ou `False`) est vraie. En Python :

```python
if condition1:
    bloc1
elif condition2:
    bloc2
else:
    bloc3
```

Les conditions sont examinées **dans l'ordre** : seul le premier bloc dont la condition est vraie est exécuté ; `else` couvre tous les cas restants. Les blocs sont délimités par l'**indentation**, qui fait partie de la syntaxe.

Une condition se construit avec les comparaisons `==`, `!=`, `<`, `<=`, `>`, `>=` et les connecteurs `and`, `or`, `not`, qui obéissent aux règles de la logique ([[logique-connecteurs]]). En particulier, la négation de `a < x and x < b` est `x <= a or x >= b` (lois de De Morgan, voir [[negation-contraposee]]).

Au collège, Scratch propose les blocs « si … alors » et « si … alors … sinon » ; au lycée, l'instruction conditionnelle fait partie des notions d'algorithmique de seconde.

## Exemples et contre-exemples

**Année bissextile** (calendrier grégorien) : une année est bissextile si elle est divisible par 400, ou si elle est divisible par 4 sans l'être par 100.

```python
def bissextile(annee):
    if annee % 400 == 0:
        return True
    elif annee % 100 == 0:
        return False
    else:
        return annee % 4 == 0
```

On obtient `True` pour 2000 et 2024, `False` pour 1900 et 2023. L'ordre des tests compte : en testant d'abord la divisibilité par 4, 1900 serait déclarée bissextile.

**Indentation.** Dans le programme suivant, la ligne `s = s + 1` n'est pas dans le bloc du `if` : elle est exécutée à chaque passage, que la condition soit vraie ou non.

```python
s = 0
for i in range(1, 7):
    if i % 2 == 0:
        print(i)
    s = s + 1
```

À la fin, `s` vaut 6 et non 3. L'item 28 du vrai-faux de l'épreuve disciplinaire 2025 repose sur une erreur voisine : un compteur placé hors de toutes les boucles n'est incrémenté qu'une fois.

## Erreurs classiques

- Écrire `if x = 3:` au lieu de `if x == 3:` (Python refuse ; d'autres langages l'acceptent avec un autre sens).
- Mal ordonner les cas d'une cascade `if … elif` : un cas particulier placé après un cas plus général n'est jamais atteint.
- Nier une condition composée en niant chaque morceau sans échanger `and` et `or`.
- Oublier un cas (bornes d'un intervalle, valeur nulle) : le `else` final traite alors des situations non prévues.

## À l'oral

Leçon 41 (problèmes et algorithmes) et leçon 42 (types de raisonnement) : la disjonction de cas en mathématiques et la structure `if … elif … else` se répondent.
