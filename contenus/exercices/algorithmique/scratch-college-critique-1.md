---
id: scratch-college-critique-1
type: critique
titre: "De « répéter jusqu'à » à while"
notions: [scratch-college]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: [capes-ext-bac5-2027]
confusions: [condition-arret-au-lieu-de-negation]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève de seconde traduit en Python un script Scratch vu au collège.

```text
mettre n à 1
répéter jusqu'à n > 100
    mettre n à n * 2
dire n
```

Il écrit :

```python
n = 1
while n > 100:
    n = n * 2
print(n)
```

Trouve la ligne fautive de son raisonnement et corrige la traduction.

## Raisonnement
1. Le script Scratch commence par donner à `n` la valeur 1.
2. « Répéter jusqu'à $n > 100$ » répète le bloc tant que $n > 100$ est vrai.
3. En Python, on écrit donc `while n > 100:`.
4. Le programme Python affiche la même valeur que le script, 128.

## Indices
1. Que fait « répéter jusqu'à » quand la condition est fausse au départ ?
2. Avec `n = 1`, la condition `n > 100` est-elle vraie ?

## Étape clé
« Répéter jusqu'à C » s'arrête quand C devient vraie : il répète tant que C est fausse.

## Corrigé
**La ligne 2 est fausse.** « Répéter jusqu'à $n > 100$ » répète le bloc **tant que** $n > 100$ est **faux**, et s'arrête dès que $n > 100$. Le script Scratch double $n$ jusqu'à 128 et dit 128.

Avec `while n > 100:`, la condition est fausse dès le départ ($n = 1$) : la boucle n'est jamais exécutée et le programme affiche 1.

Traduction correcte : `while n <= 100:` (ou `while not (n > 100):`).

## Erreurs fréquentes
- Accuser la ligne 3 : elle découle correctement de la ligne 2, qui est la vraie source de l'erreur.
- Penser que les deux boucles diffèrent seulement d'un passage.
