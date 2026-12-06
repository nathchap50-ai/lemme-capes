---
id: decomposition-elements-simples-calcul-2
type: calcul
titre: "Une somme télescopique"
notions: [decomposition-elements-simples]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{1}{4} - \frac{1}{2(n+1)(n+2)}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Décompose en éléments simples $\dfrac{1}{X(X + 1)(X + 2)}$.
2. En déduire, pour $n \geq 1$, une expression simple de $S_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k(k + 1)(k + 2)}$, puis la limite de $(S_n)$.

## Indices
1. Trois pôles simples : $0$, $-1$, $-2$.
2. Regroupe : $\frac{1}{2k} - \frac{1}{k + 1} + \frac{1}{2(k + 2)} = \frac12\left(\frac{1}{k(k + 1)} - \frac{1}{(k + 1)(k + 2)}\right)$.
3. La somme devient télescopique.

## Étape clé
Reconnaître la différence $u_k - u_{k+1}$ avec $u_k = \frac{1}{k(k + 1)}$.

## Corrigé
1. Coefficients : en $0$, $\frac{1}{1 \times 2} = \frac12$ ; en $-1$, $\frac{1}{(-1) \times 1} = -1$ ; en $-2$, $\frac{1}{(-2)(-1)} = \frac12$.
$$
\frac{1}{X(X + 1)(X + 2)} = \frac{1/2}{X} - \frac{1}{X + 1} + \frac{1/2}{X + 2}.
$$
2. Pour $k \geq 1$, avec $u_k = \frac{1}{k(k + 1)}$ : $\frac{1}{k(k + 1)(k + 2)} = \frac12 (u_k - u_{k+1})$ (en effet $u_k - u_{k+1} = \frac{(k + 2) - k}{k(k + 1)(k + 2)}$). Par télescopage,
$$
S_n = \frac12 (u_1 - u_{n+1}) = \frac14 - \frac{1}{2(n + 1)(n + 2)}.
$$
Contrôle : $S_1 = \frac16$ et $\frac14 - \frac{1}{12} = \frac16$. La suite $(S_n)$ converge vers $\frac14$.
