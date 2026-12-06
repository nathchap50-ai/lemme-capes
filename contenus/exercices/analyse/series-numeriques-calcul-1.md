---
id: series-numeriques-calcul-1
type: calcul
titre: "Une somme télescopique"
notions: [series-numeriques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [suite-confondue-avec-serie]
reponse: '\frac{1}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n\in\mathbb{N}^*$, on pose $u_n=\dfrac{1}{n(n+1)(n+2)}$.

1. Montre que pour tout $n\geq1$, $u_n=\dfrac12\left(\dfrac{1}{n(n+1)}-\dfrac{1}{(n+1)(n+2)}\right)$.
2. En déduire que la série $\sum_{n\geq1}u_n$ converge et calcule $\sum_{n=1}^{+\infty}u_n$.

## Indices
1. Réduis au même dénominateur $n(n+1)(n+2)$ la différence entre parenthèses.
2. Pose $a_n=\frac{1}{n(n+1)}$ : la série s'écrit avec des $a_n-a_{n+1}$.
3. Calcule la somme partielle $S_N=\sum_{n=1}^{N}u_n$ explicitement, puis sa limite.

## Étape clé
Écrire la somme partielle jusqu'à un rang $N$ fini avant tout passage à la limite : c'est elle qui télescope.

## Corrigé
1. Pour $n\geq1$ :

$$
\frac{1}{n(n+1)}-\frac{1}{(n+1)(n+2)}=\frac{(n+2)-n}{n(n+1)(n+2)}=\frac{2}{n(n+1)(n+2)} ,
$$

d'où $u_n=\frac12\left(\frac{1}{n(n+1)}-\frac{1}{(n+1)(n+2)}\right)$.

2. Posons $a_n=\frac{1}{n(n+1)}$, de sorte que $u_n=\frac12(a_n-a_{n+1})$. Pour $N\geq1$,

$$
S_N=\sum_{n=1}^{N}u_n=\frac12\sum_{n=1}^{N}(a_n-a_{n+1})=\frac12\left(a_1-a_{N+1}\right)=\frac12\left(\frac12-\frac{1}{(N+1)(N+2)}\right).
$$

Comme $\frac{1}{(N+1)(N+2)}\to0$, la suite $(S_N)$ converge vers $\frac14$. La série converge et

$$
\sum_{n=1}^{+\infty}\frac{1}{n(n+1)(n+2)}=\frac14 .
$$

## Erreurs fréquentes
- Écrire directement $\sum_{n=1}^{+\infty}a_n-\sum_{n=1}^{+\infty}a_{n+1}$ sans avoir justifié la convergence de chacune des deux séries (ici elles convergent, mais il faut le dire), ou pire, avec des séries divergentes.
- Se tromper de terme restant : le télescopage laisse $a_1-a_{N+1}$, pas $a_0$ (non défini ici).
- Conclure « $u_n\to0$ donc la série converge ».
