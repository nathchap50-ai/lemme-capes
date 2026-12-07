---
id: pourcentages-taux-evolution-calcul-1
type: calcul
titre: "Soldes puis hausse, taux moyen et moyenne des taux"
notions: [pourcentages-taux-evolution]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [additionner-pourcentages]
reponse: '-10\,\%\ ;\ \sqrt{0{,}9} - 1 \approx -5{,}1\,\%'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Un article est soldé à $-25$ %, puis son prix soldé augmente de $20$ %. Quel est le taux d'évolution global par rapport au prix initial ?
2. Calcule le taux moyen par étape $t_m$ de ces deux évolutions et compare-le à la moyenne $\frac{t_1 + t_2}{2}$ des deux taux. Démontre ensuite que, pour tous taux $t_1, t_2 > -1$, on a toujours $t_m \leq \frac{t_1 + t_2}{2}$, et précise le cas d'égalité.

## Indices
1. Écris le coefficient multiplicateur de chaque évolution.
2. Multiplie-les.
3. Retranche $1$ et exprime en pourcentage.
4. $1 + t_m$ est la moyenne géométrique de $1 + t_1$ et $1 + t_2$ ; compare-la à leur moyenne arithmétique.

## Étape clé
Composer les évolutions par le produit des coefficients, et non par la somme des taux.

## Corrigé
**1.** Les coefficients sont $1 - 0{,}25 = 0{,}75$ et $1 + 0{,}20 = 1{,}2$. Le coefficient global est $0{,}75 \times 1{,}2 = 0{,}9$, donc le taux global est $0{,}9 - 1 = -0{,}1$ : une **baisse de $10$ %**.

Contrôle avec un prix de $100$ € : $75$ € après les soldes, puis $75 \times 1{,}2 = 90$ €.

**2.** $(1 + t_m)^2 = 0{,}9$, donc $t_m = \sqrt{0{,}9} - 1 \approx -5{,}1$ %, alors que $\frac{t_1 + t_2}{2} = \frac{-25 + 20}{2} = -2{,}5$ % : la moyenne des taux surestime le taux moyen.
En général, posons $a = 1 + t_1 > 0$ et $b = 1 + t_2 > 0$. Alors $1 + t_m = \sqrt{ab}$ et
$$
\frac{a + b}{2} - \sqrt{ab} = \frac{\left(\sqrt{a} - \sqrt{b}\right)^2}{2} \geq 0,
$$
donc $1 + t_m \leq 1 + \frac{t_1 + t_2}{2}$, soit $t_m \leq \frac{t_1 + t_2}{2}$, avec égalité si et seulement si $t_1 = t_2$. Le même résultat vaut pour $n$ évolutions, par l'inégalité arithmético-géométrique.

## Erreurs fréquentes
- Additionner les taux : $-25 + 20 = -5$ %.
- Appliquer la hausse de $20$ % au prix initial.
