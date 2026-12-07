---
id: methode-de-newton-calcul-1
type: calcul
titre: "Héron en fractions et équation de Pell-Fermat"
notions: [methode-de-newton]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: []
reponse: 'x_1 = \frac{3}{2},\ x_2 = \frac{17}{12},\ x_3 = \frac{577}{408}\text{ ; }x_n-\sqrt2=\frac{1}{q_n^2(x_n+\sqrt2)}'
origine: lemme
relecture: a-relire
---

## Énoncé
On applique la méthode de Héron, $x_{n+1} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right)$, avec $x_0 = 2$.

1. Calcule $x_1$, $x_2$ et $x_3$ sous forme de fractions irréductibles.
2. Compare $x_3$ à $\sqrt{2} \approx 1{,}414\,213\,6$.
3. Soit $p, q$ des entiers naturels non nuls tels que $p^2 - 2q^2 = 1$. Démontre que $\frac12\left(\frac pq + \frac{2q}{p}\right) = \frac{p'}{q'}$ avec $p' = p^2 + 2q^2$, $q' = 2pq$, et que $p'^2 - 2q'^2 = 1$. Déduis-en que, pour $n \geq 1$, $x_n = \frac{p_n}{q_n}$ avec $p_n^2 - 2q_n^2 = 1$, que cette fraction est irréductible, et que $x_n - \sqrt2 = \frac{1}{q_n^2\,(x_n + \sqrt2)}$. Retrouve l'écart de la question 2.

## Indices
1. $x_1 = \frac{1}{2}(2 + 1)$.
2. Pour $x_3$, réduis $\frac{17}{12} + \frac{24}{17}$ au même dénominateur.
3. Pour la question 3, développe $(p^2 + 2q^2)^2 - 8p^2q^2$.

## Étape clé
Calculer exactement $x_3 = \frac{1}{2}\left(\frac{17}{12} + \frac{24}{17}\right)$.

## Corrigé
1. $x_1 = \frac{1}{2}(2 + 1) = \frac{3}{2}$.

   $x_2 = \frac{1}{2}\left(\frac{3}{2} + \frac{4}{3}\right) = \frac{1}{2} \cdot \frac{17}{6} = \frac{17}{12}$.

   $x_3 = \frac{1}{2}\left(\frac{17}{12} + \frac{24}{17}\right) = \frac{1}{2} \cdot \frac{289 + 288}{204} = \frac{577}{408}$.

2. $\frac{577}{408} \approx 1{,}414\,215\,7$, soit un écart d'environ $2{,}1 \times 10^{-6}$ avec $\sqrt{2}$. Les écarts successifs sont environ $0{,}086$, $0{,}0025$ et $0{,}000\,002\,1$ : chacun est de l'ordre du carré du précédent (convergence quadratique).

3. On a $\frac12\left(\frac pq + \frac{2q}{p}\right) = \frac{p^2 + 2q^2}{2pq} = \frac{p'}{q'}$, et
$$
p'^2 - 2q'^2 = (p^2 + 2q^2)^2 - 8p^2q^2 = (p^2 - 2q^2)^2 = 1.
$$
Comme $x_1 = \frac32$ et $3^2 - 2 \times 2^2 = 1$, une récurrence donne, pour tout $n \geq 1$, $x_n = \frac{p_n}{q_n}$ avec $p_n^2 - 2q_n^2 = 1$ : on retrouve $\frac{17}{12}$ ($289 - 288 = 1$) et $\frac{577}{408}$ ($332\,929 - 332\,928 = 1$). Un diviseur commun à $p_n$ et $q_n$ divise $p_n^2 - 2q_n^2 = 1$ : la fraction est irréductible. Enfin, en divisant par $q_n^2$,
$$
x_n^2 - 2 = \frac{1}{q_n^2}, \qquad\text{donc}\qquad x_n - \sqrt2 = \frac{1}{q_n^2\,(x_n + \sqrt2)} .
$$
Pour $n = 3$ : $x_3 - \sqrt2 = \frac{1}{408^2\,(x_3 + \sqrt2)} \approx \frac{1}{166\,464 \times 2{,}828} \approx 2{,}1 \times 10^{-6}$, ce qui confirme l'écart observé. Comme $x_n + \sqrt2 > 2\sqrt2$, on a même la majoration explicite $0 < x_n - \sqrt2 < \frac{1}{2\sqrt2\,q_n^2}$. Les fractions de Héron sont des solutions de l'équation de Pell-Fermat $p^2 - 2q^2 = 1$.

## Erreurs fréquentes
- Arrondir dès $x_1$ et perdre la valeur exacte.
- Oublier le facteur $\frac{1}{2}$.
