---
id: methode-de-newton-calcul-1
type: calcul
titre: "Héron en fractions"
notions: [methode-de-newton]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: 'x_1 = \frac{3}{2},\ x_2 = \frac{17}{12},\ x_3 = \frac{577}{408}'
origine: lemme
relecture: a-relire
---

## Énoncé
On applique la méthode de Héron, $x_{n+1} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right)$, avec $x_0 = 2$.

1. Calcule $x_1$, $x_2$ et $x_3$ sous forme de fractions irréductibles.
2. Compare $x_3$ à $\sqrt{2} \approx 1{,}414\,213\,6$.

## Indices
1. $x_1 = \frac{1}{2}(2 + 1)$.
2. Pour $x_3$, réduis $\frac{17}{12} + \frac{24}{17}$ au même dénominateur.

## Étape clé
Calculer exactement $x_3 = \frac{1}{2}\left(\frac{17}{12} + \frac{24}{17}\right)$.

## Corrigé
1. $x_1 = \frac{1}{2}(2 + 1) = \frac{3}{2}$.

   $x_2 = \frac{1}{2}\left(\frac{3}{2} + \frac{4}{3}\right) = \frac{1}{2} \cdot \frac{17}{6} = \frac{17}{12}$.

   $x_3 = \frac{1}{2}\left(\frac{17}{12} + \frac{24}{17}\right) = \frac{1}{2} \cdot \frac{289 + 288}{204} = \frac{577}{408}$.

2. $\frac{577}{408} \approx 1{,}414\,215\,7$, soit un écart d'environ $2{,}1 \times 10^{-6}$ avec $\sqrt{2}$. Les écarts successifs sont environ $0{,}086$, $0{,}0025$ et $0{,}000\,002\,1$ : chacun est de l'ordre du carré du précédent (convergence quadratique).

On remarque aussi que $577^2 - 2 \times 408^2 = 1$ : les fractions de Héron sont liées à l'équation de Pell-Fermat $p^2 - 2q^2 = 1$.

## Erreurs fréquentes
- Arrondir dès $x_1$ et perdre la valeur exacte.
- Oublier le facteur $\frac{1}{2}$.
