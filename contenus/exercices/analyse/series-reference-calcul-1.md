---
id: series-reference-calcul-1
type: calcul
titre: "La somme des n/2ⁿ"
notions: [series-reference]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [suite-confondue-avec-serie]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $N\geq1$, on pose $S_N=\displaystyle\sum_{n=1}^{N}\frac{n}{2^n}$.

1. Calcule $S_N-\dfrac12 S_N$ en fonction de $N$.
2. En déduire que la série $\sum_{n\geq1}\frac{n}{2^n}$ converge et calcule sa somme.

## Indices
1. Écris $\frac12 S_N=\sum_{n=1}^{N}\frac{n}{2^{n+1}}=\sum_{m=2}^{N+1}\frac{m-1}{2^m}$.
2. Dans la différence, les termes d'indice $2$ à $N$ se regroupent en $\frac{1}{2^m}$ : il reste une somme géométrique finie et un terme isolé.
3. Pour la limite, $\frac{N}{2^N}\to0$ par croissances comparées.

## Étape clé
Faire la manipulation « $S - \frac12 S$ » sur la somme partielle $S_N$, finie, et non sur la somme infinie, dont on ne sait pas encore qu'elle existe.

## Corrigé
**1.** Par le changement d'indice $m=n+1$,

$$
\frac12 S_N=\sum_{n=1}^{N}\frac{n}{2^{n+1}}=\sum_{m=2}^{N+1}\frac{m-1}{2^m} .
$$

Donc

$$
S_N-\frac12 S_N=\frac12+\sum_{m=2}^{N}\frac{m-(m-1)}{2^m}-\frac{N}{2^{N+1}}=\sum_{m=1}^{N}\frac{1}{2^m}-\frac{N}{2^{N+1}}=1-\frac{1}{2^N}-\frac{N}{2^{N+1}} .
$$

**2.** Ainsi $S_N=2-\dfrac{2}{2^N}-\dfrac{N}{2^N}$. Comme $\frac{1}{2^N}\to0$ et $\frac{N}{2^N}=\frac{N}{e^{N\ln 2}}\to0$ par croissances comparées, $(S_N)$ converge vers $2$. La série converge et

$$
\sum_{n=1}^{+\infty}\frac{n}{2^n}=2 .
$$

**Contrôle.** $S_1=\frac12$, $S_2=1$, $S_3=\frac{11}{8}$ ; la formule donne $S_3=2-\frac14-\frac38=\frac{11}{8}$.

**Remarque.** La même méthode donne, pour $\lvert q\rvert<1$, $\sum_{n=1}^{+\infty}nq^n=\frac{q}{(1-q)^2}$ : on calcule $(1-q)\sum_{n=1}^{N}nq^n$.

## Erreurs fréquentes
- Écrire $S-\frac12S=\sum\frac1{2^n}$ directement sur les sommes infinies : le calcul suppose la convergence, qu'il s'agit justement d'établir.
- Oublier le terme isolé $-\frac{N}{2^{N+1}}$ dans la différence.
- Conclure sans justifier que $\frac{N}{2^N}\to0$.
