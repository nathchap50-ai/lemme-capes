---
id: loi-binomiale-critique-1
type: critique
titre: "Tirages sans remise et loi binomiale"
notions: [loi-binomiale]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [avec-ou-sans-remise, binomiale-sans-justification]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Une urne contient $10$ boules rouges et $10$ boules noires. On tire successivement $5$ boules **sans remise** et on note $X$ le nombre de boules rouges. Trouve la ligne fautive, puis calcule correctement $P(X=5)$.

## Raisonnement
1. Chaque tirage est une épreuve à deux issues : rouge (succès) ou noire.
2. Au premier tirage, la probabilité de succès est $\frac{10}{20}=\frac12$.
3. Les $5$ tirages sont donc des épreuves de Bernoulli indépendantes de paramètre $\frac12$.
4. $X\sim\mathcal{B}\left(5,\frac12\right)$ et $P(X=5)=\frac{1}{32}$.

## Indices
1. Après avoir tiré une boule rouge, quelle est la probabilité que la suivante soit rouge ?
2. Pour le calcul correct, travaille avec les parties à $5$ éléments de l'urne.

## Étape clé
Vérifier l'indépendance des épreuves : sans remise, la composition de l'urne change à chaque tirage.

## Corrigé
**La ligne 3 est fausse** : les tirages ne sont pas indépendants. Sachant que la première boule est rouge, la deuxième l'est avec probabilité $\frac{9}{19}\neq\frac12$. Les hypothèses du schéma de Bernoulli ne sont pas vérifiées et $X$ ne suit pas une loi binomiale (c'est une loi hypergéométrique).

Calcul correct : l'ensemble des $5$ boules tirées est une partie à $5$ éléments, et les $\binom{20}{5}=15\,504$ parties sont équiprobables. Une seule famille de parties donne $X=5$ : celles formées de $5$ rouges, au nombre de $\binom{10}{5}=252$. Donc
$$
P(X=5)=\frac{252}{15\,504}=\frac{21}{1292}\approx 0{,}016,
$$
deux fois moins que $\frac{1}{32}\approx 0{,}031$.

## Erreurs fréquentes
- Placer l'erreur en ligne 2 : cette probabilité est juste, mais elle ne vaut que pour le premier tirage.
- Croire que « à chaque tirage, la probabilité de rouge est $\frac12$ » suffit : c'est vrai pour la loi de chaque tirage pris isolément (par symétrie), mais l'indépendance manque.
