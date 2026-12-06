---
id: listes-python-vf-1
type: vrai-faux
titre: "Ajouts, copies et alias"
notions: [listes-python]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [alias-liste]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : à la fin de ce programme, `L` vaut `[1, 2, 3, 4]`.

```python
L = [1, 2]
L + [3]
M = L
M.append(4)
```

## Indices
1. `L + [3]` modifie-t-il `L` ? Le résultat est-il rangé quelque part ?
2. Après `M = L`, combien y a-t-il de listes ?

## Étape clé
`L + [3]` crée une nouvelle liste, aussitôt perdue ; `M.append(4)` modifie la liste partagée par `M` et `L`.

## Corrigé
**Faux.** `L + [3]` calcule une nouvelle liste `[1, 2, 3]` mais ne la range nulle part : `L` reste `[1, 2]`. Ensuite `M = L` fait de `M` un autre nom de la même liste, et `M.append(4)` la modifie. À la fin, `L` vaut `[1, 2, 4]`.

Pour obtenir `[1, 2, 3, 4]`, il faudrait écrire `L.append(3)` (ou `L = L + [3]`) à la deuxième ligne.

## Erreurs fréquentes
- Penser que `L + [3]` modifie `L`.
- Penser que `M.append(4)` laisse `L` inchangée.
