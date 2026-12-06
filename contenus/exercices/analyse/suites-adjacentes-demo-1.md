---
id: suites-adjacentes-demo-1
type: demonstration
titre: "Le nombre e est irrationnel"
notions: [suites-adjacentes]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$, on pose $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \dfrac{1}{n \cdot n!}$. On admet que $(u_n)$ converge vers $e$.

1. Montre que $(u_n)$ est strictement croissante et $(v_n)$ strictement décroissante.
2. En déduire que $(u_n)$ et $(v_n)$ sont adjacentes et que, pour tout $n \geq 1$, $u_n < e < v_n$.
3. On suppose que $e = \frac pq$ avec $p, q$ entiers naturels non nuls. En multipliant l'encadrement de la question 2 au rang $n = q$ par $q!$, obtiens une contradiction.

## Indices
1. Pour $(v_n)$, calcule $v_{n+1} - v_n$ et réduis au dénominateur commun $n(n+1)\,(n+1)!$.
2. L'inégalité stricte vient de la monotonie stricte : $u_n < u_{n+1} \leq e$.
3. Vérifie que $q!\,u_q$ est un entier et que $q!\,e$ en est un aussi.
4. L'encadrement obtenu place un entier strictement entre deux entiers consécutifs.

## Étape clé
Obtenir l'encadrement **strict** $u_q < e < v_q$, puis voir qu'après multiplication par $q!$ l'écart vaut $\frac1q \leq 1$.

## Corrigé
**1.** $u_{n+1} - u_n = \frac{1}{(n+1)!} > 0$. Ensuite, avec $D = n(n+1)\,(n+1)!$ :
$$
v_{n+1} - v_n = \frac{1}{(n+1)!} + \frac{1}{(n+1)\,(n+1)!} - \frac{1}{n\cdot n!} = \frac{n(n+1) + n - (n+1)^2}{D} = -\frac{1}{D} < 0,
$$
car $\frac{D}{(n+1)!} = n(n+1)$, $\frac{D}{(n+1)(n+1)!} = n$ et $\frac{D}{n\cdot n!} = (n+1)^2$.

**2.** $v_n - u_n = \frac{1}{n\cdot n!} \to 0$ : avec la question 1, les suites sont adjacentes et ont la même limite, ici $e$. Pour tout $n \geq 1$ : $u_n < u_{n+1} \leq e$ et $e \leq v_{n+1} < v_n$, donc $u_n < e < v_n$.

**3.** Supposons $e = \frac pq$ avec $p, q \in \mathbb{N}^*$. Au rang $n = q$ :
$$
u_q < \frac pq < u_q + \frac{1}{q\cdot q!}.
$$
Multiplions par $q! > 0$ : $N < p\,(q-1)! < N + \frac1q$, où $N = q!\,u_q = \sum_{k=0}^{q} \frac{q!}{k!}$ est un entier, car chaque $\frac{q!}{k!}$ en est un pour $0 \leq k \leq q$. L'entier $p\,(q-1)!$ serait strictement compris entre $N$ et $N + \frac1q \leq N + 1$, ce qui est impossible. Donc $e$ est irrationnel.

## Erreurs fréquentes
- N'obtenir que $u_n \leq e \leq v_n$ : avec des inégalités larges, la contradiction disparaît.
- Se tromper dans la réduction au même dénominateur pour $v_{n+1} - v_n$.
- Oublier de justifier que $q!\,u_q$ est entier.
