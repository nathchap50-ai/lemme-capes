---
id: scratch-college-calcul-1
type: calcul
titre: "Un programme de calcul qui triple"
notions: [scratch-college]
geste: appliquer
difficulte: 1
duree: 10
profils: [capes-ext-bac5-2027]
confusions: []
reponse: 'r = 3x'
origine: lemme
relecture: a-relire
---

## Énoncé
Voici un script Scratch.

```text
quand le drapeau vert est cliqué
demander « Choisis un nombre » et attendre
mettre x à réponse
mettre r à x + 3
mettre r à r * x
mettre r à r - x * x
dire r
```

1. Qu'affiche le lutin si l'on choisit 4 ? puis $-2$ ?
2. Conjecture le lien entre le nombre choisi et le résultat, puis démontre-le.

## Indices
1. Suis les valeurs de `r` ligne par ligne.
2. Écris le résultat en fonction de $x$ et développe.

## Étape clé
$r = (x + 3)x - x^2$.

## Corrigé
1. Pour $x = 4$ : $r = 7$, puis $28$, puis $28 - 16 = 12$. Pour $x = -2$ : $r = 1$, puis $-2$, puis $-2 - 4 = -6$.
2. Conjecture : le résultat est le triple du nombre choisi. Pour un nombre $x$ quelconque, le script calcule
$$
r = (x + 3)\,x - x^2 = x^2 + 3x - x^2 = 3x .
$$
Le lutin affiche toujours le triple du nombre choisi.

Au collège, c'est l'occasion de distinguer les exemples, qui permettent de conjecturer, et le calcul littéral, qui démontre.

## Erreurs fréquentes
- Calculer `r * x` avec la valeur initiale de `r` (qui n'existe pas) au lieu de $x + 3$.
- Conclure à partir des deux exemples, sans le calcul littéral.
