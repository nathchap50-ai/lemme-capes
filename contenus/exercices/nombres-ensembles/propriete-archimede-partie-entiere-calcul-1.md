---
id: propriete-archimede-partie-entiere-calcul-1
type: calcul
titre: "Compter des multiples avec la partie entière"
notions: [propriete-archimede-partie-entiere]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '142 \text{ multiples de } 7 \text{ ; } e = 164'
origine: lemme
relecture: a-relire
---

## Énoncé
Combien y a-t-il de multiples de $7$ dans $\llbracket 1, 1000 \rrbracket$ ? Justifie le résultat général : pour $n, b \in \mathbb{N}^*$, le nombre de multiples de $b$ dans $\llbracket 1, n \rrbracket$ est $\left\lfloor \frac{n}{b} \right\rfloor$.

En déduis le plus grand entier $e$ tel que $7^e$ divise $1000!$.

## Indices
1. Les multiples de $b$ dans $\llbracket 1, n \rrbracket$ sont les $kb$ avec $k \geq 1$ et $kb \leq n$.
2. $kb \leq n \iff k \leq \frac{n}{b}$.
3. Pour un entier $k$, $k \leq z \iff k \leq \lfloor z \rfloor$.
4. Pour $1000!$, compte séparément les facteurs $7$ apportés par les multiples de $7$, de $49$, de $343$.

## Étape clé
L'équivalence $k \leq z \iff k \leq \lfloor z \rfloor$ pour $k$ entier, qui vient de la définition de $\lfloor z \rfloor$ comme plus grand entier inférieur ou égal à $z$.

## Corrigé
Les multiples de $b$ dans $\llbracket 1, n \rrbracket$ sont les nombres $kb$ avec $k \in \mathbb{N}^*$ et $kb \leq n$, c'est-à-dire $k \leq \frac{n}{b}$. Pour $k$ entier, $k \leq \frac{n}{b} \iff k \leq \left\lfloor \frac{n}{b} \right\rfloor$. Les valeurs de $k$ possibles sont donc $1, 2, \dots, \left\lfloor \frac{n}{b} \right\rfloor$ : il y en a $\left\lfloor \frac{n}{b} \right\rfloor$.

Pour $n = 1000$ et $b = 7$ : $1000 = 7 \times 142 + 6$, donc $\left\lfloor \frac{1000}{7} \right\rfloor = 142$. Il y a **$142$** multiples de $7$ (le plus grand est $994$).

**Puissance de $7$ dans $1000!$.** Comme $7$ est premier, l'exposant de $7$ dans $1000! = 1 \times 2 \times \dots \times 1000$ est la somme des exposants $v(m)$ de $7$ dans chaque facteur $m$. Un entier $m$ apporte un facteur $7$ pour chaque $k \geq 1$ tel que $7^k \mid m$ : $v(m) = \#\{k \geq 1 \mid 7^k \mid m\}$. En échangeant les deux sommes,
$$
e = \sum_{m=1}^{1000} v(m) = \sum_{k \geq 1} \#\{m \in \llbracket 1, 1000 \rrbracket \mid 7^k \mid m\} = \left\lfloor \frac{1000}{7} \right\rfloor + \left\lfloor \frac{1000}{49} \right\rfloor + \left\lfloor \frac{1000}{343} \right\rfloor = 142 + 20 + 2 = 164,
$$
les termes suivants étant nuls ($7^4 = 2401 > 1000$). C'est la formule de Legendre.

## Erreurs fréquentes
- Arrondir $\frac{1000}{7} \approx 142{,}86$ à $143$.
- Compter $0$ parmi les multiples alors que l'intervalle commence à $1$.
