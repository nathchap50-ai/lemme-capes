---
id: regle-de-dalembert-demo-1
type: demonstration
titre: "Démontrer la règle de d'Alembert"
notions: [regle-de-dalembert]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [rapport-inferieur-a-un-donc-converge]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)$ une suite de réels strictement positifs telle que $\dfrac{u_{n+1}}{u_n}\to\ell$, avec $\ell\in[0,+\infty[$.

1. On suppose $\ell<1$. Montre qu'il existe $q\in\,]0,1[$ et $N\in\mathbb{N}$ tels que $u_n\leq u_Nq^{n-N}$ pour tout $n\geq N$, puis que $\sum u_n$ converge.
2. On suppose $\ell>1$. Montre que $\sum u_n$ diverge grossièrement.
3. Montre par deux exemples que l'on ne peut pas conclure si $\ell=1$.

## Indices
1. Choisis $q$ strictement entre $\ell$ et $1$, par exemple leur milieu, et applique la définition de la limite avec $\varepsilon=q-\ell$.
2. Une récurrence immédiate donne la majoration ; compare ensuite à une série géométrique.
3. Pour $\ell>1$, montre que $(u_n)$ est croissante à partir d'un certain rang.
4. Pense aux séries de Riemann.

## Étape clé
Le choix d'une constante $q$ strictement comprise entre $\ell$ et $1$ : c'est elle qui permet la comparaison avec une série géométrique, ce qu'une simple inégalité $\frac{u_{n+1}}{u_n}<1$ ne permet pas.

## Corrigé
1. Posons $q=\frac{1+\ell}{2}$ ; comme $0\leq\ell<1$, on a $\ell<q<1$ et $q>0$. Par définition de la limite avec $\varepsilon=q-\ell>0$, il existe $N$ tel que pour $n\geq N$, $\frac{u_{n+1}}{u_n}\leq\ell+\varepsilon=q$, soit $u_{n+1}\leq qu_n$ (car $u_n>0$).

Montrons par récurrence que $u_n\leq u_Nq^{n-N}$ pour $n\geq N$ : c'est une égalité pour $n=N$ ; si c'est vrai au rang $n\geq N$, alors $u_{n+1}\leq qu_n\leq u_Nq^{n+1-N}$ (car $q>0$).

Pour $n\geq N$, $0<u_n\leq(u_Nq^{-N})\,q^n$. La série géométrique $\sum q^n$ converge car $0<q<1$ ; par comparaison de séries à termes positifs, $\sum u_n$ converge.

2. Posons $q=\frac{1+\ell}{2}$ ; alors $1<q<\ell$. Avec $\varepsilon=\ell-q>0$, il existe $N$ tel que pour $n\geq N$, $\frac{u_{n+1}}{u_n}\geq\ell-\varepsilon=q>1$, donc $u_{n+1}\geq u_n$. La suite $(u_n)_{n\geq N}$ est croissante, donc $u_n\geq u_N>0$ pour $n\geq N$ : $(u_n)$ ne tend pas vers $0$ et la série diverge grossièrement.

3. Pour $u_n=\frac1n$ : $\frac{u_{n+1}}{u_n}=\frac{n}{n+1}\to1$ et $\sum\frac1n$ diverge. Pour $u_n=\frac1{n^2}$ : $\frac{u_{n+1}}{u_n}=\left(\frac{n}{n+1}\right)^2\to1$ et $\sum\frac1{n^2}$ converge. Le seul fait que $\ell=1$ ne détermine donc pas la nature.

## Erreurs fréquentes
- Prendre $q=\ell$ : on n'obtient pas d'inégalité $u_{n+1}\leq\ell u_n$ à partir d'un rang (le rapport peut approcher $\ell$ par valeurs supérieures).
- Oublier la positivité de $u_n$ en multipliant l'inégalité $\frac{u_{n+1}}{u_n}\leq q$ par $u_n$.
- Au cas $\ell>1$, conclure « la série diverge » sans dire pourquoi : c'est la non-convergence vers $0$ du terme général qui conclut.
