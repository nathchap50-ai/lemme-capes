---
notions: [fonctions-python]
origine: lemme
relecture: a-relire
---

## Que fait l'instruction `return` ? {#return}
Elle renvoie une valeur au programme qui a appelé la fonction et **arrête** la fonction immédiatement.

## `print` ou `return` ? {#print-return}
`print` affiche une valeur ; `return` la renvoie, pour qu'on puisse la réutiliser dans un calcul. Une fonction qui affiche sans renvoyer renvoie `None`.

## Que renvoie une fonction sans `return` ? {#none}
La valeur spéciale `None`. Une expression comme `f(3) + 1` provoque alors une erreur.

## Variables locales {#locales}
Les paramètres et les variables créées dans une fonction n'existent que pendant l'appel ; ils ne modifient pas les variables de même nom du programme principal.

## Passer une fonction en paramètre {#fonction-parametre}
`def taux(f, a, h): return (f(a + h) - f(a)) / h` calcule le taux d'accroissement de n'importe quelle fonction `f` passée à l'appel.

## Une fonction Python est-elle une fonction mathématique ? {#mathematique}
Pas toujours : si elle utilise `random()`, deux appels avec le même paramètre peuvent renvoyer des valeurs différentes.
