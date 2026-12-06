---
id: instructions-conditionnelles-critique-1
type: critique
titre: "Des mentions qui ne tombent jamais"
notions: [instructions-conditionnelles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [cas-particulier-apres-general]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève écrit une fonction qui donne le résultat d'un examen à partir de la note sur 20, puis justifie qu'elle est correcte. Trouve la ligne fautive et corrige la fonction.

```python
def resultat(note):
    if note >= 10:
        return "admis"
    elif note >= 12:
        return "assez bien"
    elif note >= 14:
        return "bien"
    else:
        return "ajourné"
```

## Raisonnement
1. Si la note est inférieure à 10, aucun des trois tests n'est vrai : la fonction renvoie « ajourné ».
2. Si la note est entre 10 (inclus) et 12 (exclu), le premier test est vrai : « admis ».
3. Si la note est entre 12 (inclus) et 14 (exclu), le premier test est faux et le deuxième est vrai : « assez bien ».
4. Si la note est au moins 14, la fonction renvoie « bien ».

## Indices
1. Que renvoie `resultat(15)` ?
2. Pour une note de 13, le test `note >= 10` est-il faux ?

## Étape clé
Une cascade `if … elif` s'arrête au premier test vrai : les cas les plus restrictifs doivent venir en premier.

## Corrigé
**La ligne 3 est fausse.** Pour une note entre 12 et 14, le premier test `note >= 10` est **vrai** : la fonction renvoie « admis ». Les blocs « assez bien » et « bien » ne sont jamais atteints (la ligne 4 est donc fausse aussi, mais l'erreur de raisonnement apparaît d'abord en ligne 3).

Correction : tester d'abord les seuils les plus élevés.

```python
def resultat(note):
    if note >= 14:
        return "bien"
    elif note >= 12:
        return "assez bien"
    elif note >= 10:
        return "admis"
    else:
        return "ajourné"
```

## Erreurs fréquentes
- Corriger en ajoutant des conditions doubles (`note >= 10 and note < 12`) partout : c'est juste, mais l'ordre décroissant des seuils suffit.
- Accuser la ligne 1 : elle est correcte.
