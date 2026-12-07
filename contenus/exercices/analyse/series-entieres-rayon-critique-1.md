---
id: series-entieres-rayon-critique-1
type: critique
titre: "Deux rayons nuls, une différence de rayon 1"
notions: [series-entieres-rayon]
utilise: [taylor-reste-integral]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \in \mathbb{N}$, on pose $c_n = n!\left(e - \displaystyle\sum_{k=0}^{n} \frac{1}{k!}\right)$. Un candidat cherche le rayon de convergence $R$ de la série entière $\sum c_n x^n$. Trouve la ligne fautive, puis détermine $R$.

## Raisonnement
1. On écrit $c_n = a_n - b_n$ avec $a_n = e\,n!$ et $b_n = n!\displaystyle\sum_{k=0}^{n} \frac{1}{k!}$.
2. La série $\sum a_n x^n$ a pour rayon $0$ : $\frac{a_{n+1}}{a_n} = n + 1 \to +\infty$.
3. La série $\sum b_n x^n$ a aussi pour rayon $0$, puisque $b_n \geq n!$.
4. Le rayon d'une différence de deux séries entières est le minimum de leurs rayons, donc $R = 0$.

## Indices
1. Relis le point « opérations » de la fiche : dans quel cas a-t-on égalité ?
2. Avec $e = \sum_{k \geq 0} \frac{1}{k!}$, $c_n = n! \sum_{k > n} \frac{1}{k!}$ : encadre ce reste.
3. Majore $\frac{(n+1)!}{k!}$ pour $k \geq n+1$ par $\frac{1}{(n+2)^{k-n-1}}$.

## Étape clé
Les grands termes $e\,n!$ et $n!\sum_{k \leq n} \frac{1}{k!}$ se compensent : $c_n = n!\sum_{k > n} \frac{1}{k!}$ est compris entre $\frac{1}{n+1}$ et $\frac{2}{n+1}$, et le rayon vaut $1$.

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 sont justes. Le rayon d'une somme (ou d'une différence) est **au moins** le minimum des rayons, avec égalité seulement si les deux rayons sont différents. Quand ils sont égaux, des compensations peuvent l'augmenter : c'est le cas ici. La ligne 4 ne donne que $R \geq 0$, ce qui n'apprend rien.

**Calcul du rayon.** Comme $e = \sum_{k=0}^{+\infty} \frac{1}{k!}$ (formule de Taylor avec reste intégral pour l'exponentielle en $1$),
$$
c_n = n! \sum_{k=n+1}^{+\infty} \frac{1}{k!} = \frac{1}{n+1}\sum_{k=n+1}^{+\infty} \frac{(n+1)!}{k!} .
$$
Le terme $k = n+1$ vaut $1$, donc $c_n \geq \frac{1}{n+1}$. Pour $k \geq n+1$, $\frac{(n+1)!}{k!} = \frac{1}{(n+2)\cdots k} \leq \frac{1}{(n+2)^{k-n-1}}$, d'où
$$
c_n \leq \frac{1}{n+1}\sum_{j=0}^{+\infty} \frac{1}{(n+2)^j} = \frac{1}{n+1} \cdot \frac{n+2}{n+1} \leq \frac{2}{n+1} .
$$
Ainsi $\frac{1}{n+1} \leq c_n \leq \frac{2}{n+1}$. Les séries $\sum \frac{x^n}{n+1}$ et $\sum \frac{2x^n}{n+1}$ ont pour rayon $1$ ; par comparaison des coefficients, $1 \leq R \leq 1$, donc $R = 1$.

**Au bord.** En $x = 1$, $c_n \geq \frac{1}{n+1}$ et la série $\sum c_n$ diverge.

## Erreurs fréquentes
- Accuser la ligne 3 : $b_n \geq n!$ et $\sum n!\,x^n$ de rayon $0$ donnent bien un rayon nul pour $\sum b_n x^n$.
- Appliquer d'Alembert à $c_n$ sans équivalent : le quotient $\frac{c_{n+1}}{c_n}$ n'est pas facile à étudier directement.
- Ne majorer $c_n$ que par une constante : on obtient $R \geq 1$, il faut aussi la minoration pour $R \leq 1$.
