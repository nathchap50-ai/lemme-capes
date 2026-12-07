---
id: scratch-college-calcul-1
type: calcul
titre: "Un programme de calcul qui triple, sauf pour les grands nombres"
notions: [scratch-college, variables-affectation]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac5-2027]
confusions: []
reponse: 'r = 3x\text{ ; }370\,370\,368'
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
3. Un élève choisit $123\,456\,789$ et le lutin dit $370\,370\,368$. Explique ce résultat, sachant que Scratch calcule avec des nombres flottants en double précision (les entiers sont représentés exactement jusqu'à $2^{53}\approx 9{,}007\times 10^{15}$ ; entre $2^{53}$ et $2^{54}$, seuls les entiers pairs le sont). Que donnerait le même calcul en Python avec `x = 123456789` ?

## Indices
1. Suis les valeurs de `r` ligne par ligne.
2. Écris le résultat en fonction de $x$ et développe.
3. Pour la question 3, compare $x^2$ à $2^{53}$ et regarde la parité de $x^2$ et de $(x+3)x$.

## Étape clé
$r = (x + 3)x - x^2$. Pour la question 3 : l'égalité $(x+3)x - x^2 = 3x$ est exacte dans $\mathbb{R}$, pas en flottants, car $x^2$ est arrondi.

## Corrigé
1. Pour $x = 4$ : $r = 7$, puis $28$, puis $28 - 16 = 12$. Pour $x = -2$ : $r = 1$, puis $-2$, puis $-2 - 4 = -6$.
2. Conjecture : le résultat est le triple du nombre choisi. Pour un nombre $x$ quelconque, le script calcule
$$
r = (x + 3)\,x - x^2 = x^2 + 3x - x^2 = 3x .
$$
Le lutin affiche toujours le triple du nombre choisi.

Au collège, c'est l'occasion de distinguer les exemples, qui permettent de conjecturer, et le calcul littéral, qui démontre.

3. Avec $x = 123\,456\,789$, on a $x^2 = 15\,241\,578\,750\,190\,521 > 2^{53}$ : ce nombre impair n'est pas représentable, il est arrondi à l'entier pair le plus proche (ici $\ldots 520$, le cas d'égalité étant tranché vers la mantisse paire). En revanche $(x + 3)x = 15\,241\,579\,120\,560\,888$ est pair et inférieur à $2^{54}$ : il est représenté exactement. La différence calculée vaut donc
$$
15\,241\,579\,120\,560\,888 - 15\,241\,578\,750\,190\,520 = 370\,370\,368 = 3x + 1 .
$$
La démonstration de la question 2 reste juste : elle porte sur les nombres réels. Le programme, lui, calcule avec des valeurs approchées dès que les nombres dépassent $2^{53}$. En Python, `123456789` est un entier (`int`, de taille non bornée) : le calcul est exact et donne $370\,370\,367$. Avec `x = 123456789.0` (un flottant), on retrouverait $370\,370\,368$.

## Erreurs fréquentes
- Calculer `r * x` avec la valeur initiale de `r` (qui n'existe pas) au lieu de $x + 3$.
- Conclure à partir des deux exemples, sans le calcul littéral.
