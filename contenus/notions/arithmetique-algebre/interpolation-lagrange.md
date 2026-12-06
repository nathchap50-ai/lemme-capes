---
id: interpolation-lagrange
titre: "Interpolation de Lagrange"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[racines-multiplicite]]"]
ouvre_sur: []
voir_aussi: ["[[polynomes-generalites]]", "[[methodes-approchees-integrales]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, $n \in \mathbb{N}$, $x_0, \dots, x_n \in \mathbb{K}$ **deux à deux distincts** et $y_0, \dots, y_n \in \mathbb{K}$. Il existe un **unique** polynôme $P \in \mathbb{K}_n[X]$ tel que $P(x_i) = y_i$ pour tout $i \in \llbracket 0, n \rrbracket$. Il s'écrit
$$
P = \sum_{i=0}^{n} y_i L_i, \qquad L_i = \prod_{j \neq i} \frac{X - x_j}{x_i - x_j}.
$$

Les **polynômes de Lagrange** $L_i$ sont de degré $n$ et vérifient $L_i(x_j) = \delta_{ij}$ (1 si $i = j$, 0 sinon).

**Unicité** : si $P$ et $Q$ conviennent, $P - Q \in \mathbb{K}_n[X]$ a $n + 1$ racines distinctes, donc $P - Q = 0$ (voir [[racines-multiplicite]]).

**Lecture linéaire** : l'application $P \mapsto (P(x_0), \dots, P(x_n))$ est un isomorphisme de $\mathbb{K}_n[X]$ sur $\mathbb{K}^{n+1}$ ; $(L_0, \dots, L_n)$ est la base de $\mathbb{K}_n[X]$ qui correspond à la base canonique de $\mathbb{K}^{n+1}$, et la matrice de cette application dans les bases canoniques est une matrice de Vandermonde, inversible.

## Conséquences

- Les polynômes qui vérifient les mêmes conditions sans restriction de degré sont les $P + Q \prod_{j=0}^{n} (X - x_j)$, $Q \in \mathbb{K}[X]$.
- Pour tout $P \in \mathbb{K}_n[X]$, $P = \sum_{i=0}^{n} P(x_i) L_i$ ; avec $P = 1$, on obtient $\sum_{i=0}^{n} L_i = 1$.

## Exemples et contre-exemples

- Points $(0, 1)$, $(1, 3)$, $(2, 7)$ : $L_0 = \frac{(X-1)(X-2)}{2}$, $L_1 = -X(X-2)$, $L_2 = \frac{X(X-1)}{2}$, d'où $P = L_0 + 3L_1 + 7L_2 = X^2 + X + 1$ ; contrôle : $P(0) = 1$, $P(1) = 3$, $P(2) = 7$.
- Sans l'hypothèse « abscisses distinctes », il n'y a ni existence ni unicité en général : les conditions $P(0) = 0$ et $P(0) = 1$ sont incompatibles.
- Interpoler une fonction en davantage de points équidistants n'améliore pas toujours l'approximation (phénomène de Runge pour $x \mapsto \frac{1}{1 + 25x^2}$ sur $[-1, 1]$).

## Erreurs classiques

- Chercher $P$ de degré exactement $n$ : il est de degré **au plus** $n$ (ci-dessus, trois points alignés donneraient un polynôme de degré $1$).
- Oublier le dénominateur $x_i - x_j$ dans $L_i$, et donc la propriété $L_i(x_i) = 1$.
- Affirmer l'unicité parmi tous les polynômes, sans la contrainte de degré.

## À l'oral

Bac+3 et bac+5 : application des racines de polynômes et de l'algèbre linéaire. Elle sert en leçon 38 (méthodes approchées d'intégration : la méthode des trapèzes et celle de Simpson intègrent un polynôme d'interpolation) et en leçon 41 ; au lycée, la recherche d'une fonction polynomiale du second degré passant par trois points en est un cas particulier.
