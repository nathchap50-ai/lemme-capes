---
id: methode-euler-calcul-1
type: calcul
titre: "Approcher e par Euler : dix pas, puis l'ordre de l'erreur"
notions: [methode-euler]
utilise: [developpements-limites]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'y_{10} = 1{,}1^{10} \approx 2{,}594\text{ ; }e-e_n\sim\frac{e}{2n}'
origine: lemme
relecture: a-relire
---

## Énoncé
On applique la méthode d'Euler à $y' = y$, $y(0) = 1$, sur $[0, 1]$ avec le pas $h = 0{,}1$.

1. Calcule $y_1$, $y_2$ et $y_3$.
2. Exprime $y_k$ en fonction de $k$ et donne une valeur approchée de $y_{10}$.
3. Compare à $e \approx 2{,}718$ : la méthode surestime-t-elle ou sous-estime-t-elle ?
4. Pour $n \geq 1$, on note $e_n = \left(1 + \frac1n\right)^n$ l'approximation de $e$ obtenue avec $n$ pas de longueur $\frac1n$. À l'aide d'un développement limité, démontre que $e - e_n \sim \frac{e}{2n}$. Combien de pas faut-il, environ, pour une erreur inférieure à $10^{-3}$ ? Que confirme ce résultat sur la méthode ?

## Indices
1. $y_{k+1} = y_k + 0{,}1 \times y_k$.
2. Reconnais une suite géométrique.
3. Pour la question 4, développe $n\ln\left(1 + \frac1n\right)$ à l'ordre 2 en $\frac1n$, puis compose avec l'exponentielle.

## Étape clé
$y_{k+1} = 1{,}1\,y_k$, donc $y_k = 1{,}1^k$.

## Corrigé
1. $y_1 = 1{,}1$ ; $y_2 = 1{,}21$ ; $y_3 = 1{,}331$.
2. $y_{k+1} = (1 + h)\,y_k = 1{,}1\,y_k$ : suite géométrique, $y_k = 1{,}1^k$. Donc $y_{10} = 1{,}1^{10} \approx 2{,}594$.
3. L'écart avec $e$ est d'environ $0{,}12$ : la méthode sous-estime. C'est général ici, car $1 + h \leq e^h$, donc $(1 + h)^{10} \leq e^{10h} = e$. Géométriquement, la solution est convexe : la tangente est sous la courbe.

4. Avec $\ln(1 + x) = x - \frac{x^2}{2} + O(x^3)$ en $0$,
$$
n\ln\left(1 + \frac1n\right) = 1 - \frac{1}{2n} + O\left(\frac{1}{n^2}\right),
$$
donc, avec $e^u = 1 + u + O(u^2)$ en $0$,
$$
e_n = e\,\exp\left(-\frac{1}{2n} + O\left(\frac{1}{n^2}\right)\right) = e\left(1 - \frac{1}{2n} + O\left(\frac{1}{n^2}\right)\right),
$$
et $e - e_n = \frac{e}{2n} + O\left(\frac{1}{n^2}\right) \sim \frac{e}{2n}$. Pour $n = 10$, cela donne $\frac{e}{20} \approx 0{,}136$, contre un écart réel de $0{,}125$ : le terme en $\frac{1}{n^2}$ pèse encore.

L'erreur passe sous $10^{-3}$ quand $\frac{e}{2n} < 10^{-3}$ environ, soit $n$ de l'ordre de $1\,360$ (le calcul exact donne $n = 1\,359$). L'erreur est proportionnelle au pas $h = \frac1n$ : c'est ce que signifie « méthode d'ordre 1 ». Diviser le pas par $10$ divise l'erreur par $10$ environ, ce qui rend la méthode coûteuse pour une grande précision.

## Erreurs fréquentes
- Faire 11 pas au lieu de 10 pour aller de $t = 0$ à $t = 1$.
- Présenter $2{,}594$ comme la valeur de $y(1)$ : c'est une approximation.
