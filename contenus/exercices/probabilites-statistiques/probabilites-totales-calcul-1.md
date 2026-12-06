---
id: probabilites-totales-calcul-1
type: calcul
titre: "Un dé, puis des lancers de pièce"
notions: [probabilites-totales]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [probabilites-totales-sans-poids]
reponse: '\frac{21}{128}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance un dé équilibré ; s'il donne $n$, on lance ensuite $n$ fois une pièce équilibrée (lancers indépendants). Calcule la probabilité de n'obtenir aucun pile.

## Indices
1. Note $D_n$ l'événement « le dé donne $n$ », pour $n\in\llbracket 1,6\rrbracket$. Que forment ces événements ?
2. Sachant $D_n$, la probabilité de n'obtenir aucun pile est $\left(\frac12\right)^n$.
3. Somme géométrique : $\sum_{n=1}^{6}\left(\frac12\right)^n=1-\left(\frac12\right)^6$.

## Étape clé
Choisir le système complet $(D_1,\dots,D_6)$, sur lequel chaque probabilité conditionnelle est simple.

## Corrigé
Soit $Z$ l'événement « aucun pile ». Les événements $D_1,\dots,D_6$ forment un système complet, avec $P(D_n)=\frac16>0$. Sachant $D_n$, on effectue $n$ lancers indépendants, donc $P_{D_n}(Z)=\left(\frac12\right)^n$. Par la formule des probabilités totales,
$$
P(Z)=\sum_{n=1}^{6}P(D_n)P_{D_n}(Z)=\frac16\sum_{n=1}^{6}\left(\frac12\right)^n=\frac16\cdot\frac12\cdot\frac{1-\left(\frac12\right)^6}{1-\frac12}=\frac16\cdot\frac{63}{64}=\frac{21}{128}.
$$

## Erreurs fréquentes
- Oublier le facteur $\frac16$ et trouver $\frac{63}{64}$.
- Compter $7$ termes (de $n=0$ à $n=6$) dans la somme géométrique.
