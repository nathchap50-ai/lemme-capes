---
id: simulation-aleatoire-calcul-1
type: calcul
titre: "Deux dés : deux modèles, puis un seul tirage"
notions: [simulation-aleatoire]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [tirage-unique-pour-somme]
reponse: 'P(S \geq 10) = \frac{1}{6}\text{ ; }S = \lfloor d/6 \rfloor + (d \bmod 6) + 2'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés et on note $S$ la somme des résultats. Un élève simule l'expérience avec `randint(1, 6) + randint(1, 6)`, un autre avec `randint(2, 12)`.

1. Calcule $P(S \geq 10)$.
2. Vers quelle valeur tend la fréquence de l'événement « résultat $\geq 10$ » dans chacune des deux simulations, quand le nombre d'essais grandit ?
3. Un troisième élève ne veut faire qu'un appel au hasard par lancer : il tire `d = randint(0, 35)`. Propose une expression de $S$ en fonction de `d`, à l'aide de `//` et `%`, qui simule correctement la somme de deux dés, et justifie-la.

## Indices
1. Il y a 36 couples équiprobables.
2. Énumère les couples de somme 10, 11 et 12.
3. Avec `randint(2, 12)`, les 11 valeurs sont équiprobables.
4. Pour la question 3, la division euclidienne par 6 associe à chaque entier de $\llbracket 0, 35 \rrbracket$ un couple (quotient, reste).

## Étape clé
Compter les couples : 3 de somme 10, 2 de somme 11, 1 de somme 12.

## Corrigé
1. Les couples $(1^{\text{er}} \text{ dé}, 2^{\text{e}} \text{ dé})$ sont équiprobables, au nombre de 36. Somme 10 : $(4, 6)$, $(5, 5)$, $(6, 4)$ ; somme 11 : $(5, 6)$, $(6, 5)$ ; somme 12 : $(6, 6)$. Donc $P(S \geq 10) = \frac{6}{36} = \frac{1}{6}$.
2. Pour la première simulation, la fréquence tend vers $\frac{1}{6} \approx 0{,}167$ (loi des grands nombres). Pour la seconde, elle tend vers $\frac{3}{11} \approx 0{,}273$ : cette simulation ne modélise pas l'expérience.

3. On pose `S = d // 6 + d % 6 + 2`. L'application $k \mapsto (q, r)$, qui associe à $k \in \llbracket 0, 35 \rrbracket$ le quotient et le reste de sa division euclidienne par $6$, est une bijection de $\llbracket 0, 35 \rrbracket$ sur $\llbracket 0, 5 \rrbracket^2$ (existence et unicité de la division euclidienne, avec $k = 6q + r$). Comme `d` est uniforme sur les 36 entiers, le couple $(q + 1, r + 1)$ est uniforme sur $\llbracket 1, 6 \rrbracket^2$ : c'est exactement le résultat de deux dés équilibrés indépendants. Sa somme $q + r + 2$ a donc la loi de $S$, et la fréquence de « $S \geq 10$ » tend vers $\frac16$.

À l'inverse, `randint(2, 12)` ne peut pas convenir : toute expression calculée à partir d'un seul `randint(2, 12)` prend chacune de ses valeurs avec une probabilité multiple de $\frac{1}{11}$, alors que $P(S = 2) = \frac{1}{36}$.

## Erreurs fréquentes
- Compter $(4, 6)$ et $(6, 4)$ comme un seul cas.
- Penser qu'un grand nombre d'essais corrige un mauvais modèle.
