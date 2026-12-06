---
id: methode-euler-calcul-1
type: calcul
titre: "Approcher e avec dix pas"
notions: [methode-euler]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'y_{10} = 1{,}1^{10} \approx 2{,}594'
origine: lemme
relecture: a-relire
---

## Énoncé
On applique la méthode d'Euler à $y' = y$, $y(0) = 1$, sur $[0, 1]$ avec le pas $h = 0{,}1$.

1. Calcule $y_1$, $y_2$ et $y_3$.
2. Exprime $y_k$ en fonction de $k$ et donne une valeur approchée de $y_{10}$.
3. Compare à $e \approx 2{,}718$ : la méthode surestime-t-elle ou sous-estime-t-elle ?

## Indices
1. $y_{k+1} = y_k + 0{,}1 \times y_k$.
2. Reconnais une suite géométrique.

## Étape clé
$y_{k+1} = 1{,}1\,y_k$, donc $y_k = 1{,}1^k$.

## Corrigé
1. $y_1 = 1{,}1$ ; $y_2 = 1{,}21$ ; $y_3 = 1{,}331$.
2. $y_{k+1} = (1 + h)\,y_k = 1{,}1\,y_k$ : suite géométrique, $y_k = 1{,}1^k$. Donc $y_{10} = 1{,}1^{10} \approx 2{,}594$.
3. L'écart avec $e$ est d'environ $0{,}12$ : la méthode sous-estime. C'est général ici, car $1 + h \leq e^h$, donc $(1 + h)^{10} \leq e^{10h} = e$. Géométriquement, la solution est convexe : la tangente est sous la courbe.

## Erreurs fréquentes
- Faire 11 pas au lieu de 10 pour aller de $t = 0$ à $t = 1$.
- Présenter $2{,}594$ comme la valeur de $y(1)$ : c'est une approximation.
