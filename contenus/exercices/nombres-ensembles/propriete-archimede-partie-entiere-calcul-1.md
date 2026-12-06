---
id: propriete-archimede-partie-entiere-calcul-1
type: calcul
titre: "Compter des multiples avec la partie entière"
notions: [propriete-archimede-partie-entiere]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '142'
origine: lemme
relecture: a-relire
---

## Énoncé
Combien y a-t-il de multiples de $7$ dans $\llbracket 1, 1000 \rrbracket$ ? Justifie le résultat général : pour $n, b \in \mathbb{N}^*$, le nombre de multiples de $b$ dans $\llbracket 1, n \rrbracket$ est $\left\lfloor \frac{n}{b} \right\rfloor$.

## Indices
1. Les multiples de $b$ dans $\llbracket 1, n \rrbracket$ sont les $kb$ avec $k \geq 1$ et $kb \leq n$.
2. $kb \leq n \iff k \leq \frac{n}{b}$.
3. Pour un entier $k$, $k \leq z \iff k \leq \lfloor z \rfloor$.

## Étape clé
L'équivalence $k \leq z \iff k \leq \lfloor z \rfloor$ pour $k$ entier, qui vient de la définition de $\lfloor z \rfloor$ comme plus grand entier inférieur ou égal à $z$.

## Corrigé
Les multiples de $b$ dans $\llbracket 1, n \rrbracket$ sont les nombres $kb$ avec $k \in \mathbb{N}^*$ et $kb \leq n$, c'est-à-dire $k \leq \frac{n}{b}$. Pour $k$ entier, $k \leq \frac{n}{b} \iff k \leq \left\lfloor \frac{n}{b} \right\rfloor$. Les valeurs de $k$ possibles sont donc $1, 2, \dots, \left\lfloor \frac{n}{b} \right\rfloor$ : il y en a $\left\lfloor \frac{n}{b} \right\rfloor$.

Pour $n = 1000$ et $b = 7$ : $1000 = 7 \times 142 + 6$, donc $\left\lfloor \frac{1000}{7} \right\rfloor = 142$. Il y a **$142$** multiples de $7$ (le plus grand est $994$).

## Erreurs fréquentes
- Arrondir $\frac{1000}{7} \approx 142{,}86$ à $143$.
- Compter $0$ parmi les multiples alors que l'intervalle commence à $1$.
