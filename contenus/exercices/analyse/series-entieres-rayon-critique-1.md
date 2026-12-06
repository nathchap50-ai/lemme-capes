---
id: series-entieres-rayon-critique-1
type: critique
titre: "D'Alembert sur une série lacunaire"
notions: [series-entieres-rayon]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [dalembert-coefficients-nuls]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat cherche le rayon de convergence de la série entière $\displaystyle\sum_{n \geq 0} 3^n x^{2n+1}$. Trouve la ligne fautive, corrige-la et donne le bon rayon.

## Raisonnement
1. On pose $a_n = 3^n$, de sorte que la série s'écrit $\sum a_n x^{2n+1}$.
2. Pour tout $n$, $a_n \neq 0$ et $\frac{a_{n+1}}{a_n} = 3$.
3. Par la règle de d'Alembert pour les séries entières, le rayon vaut $R = \frac13$.
4. La série converge donc absolument pour $|x| < \frac13$ et diverge pour $|x| > \frac13$.

## Indices
1. Écris les premiers termes de la série : quel est le coefficient de $x^0$, de $x^1$, de $x^2$, de $x^3$ ?
2. La règle de d'Alembert pour les séries entières porte sur le coefficient de $x^n$.
3. Applique plutôt la règle de d'Alembert à la série numérique $\sum |3^n x^{2n+1}|$ à $x \neq 0$ fixé.

## Étape clé
Reconnaître que $a_n$ n'est pas le coefficient de $x^n$ : les coefficients d'indice pair de la série sont nuls.

## Corrigé
Les lignes 1 et 2 sont exactes, mais **la ligne 3 est fausse**. La règle de d'Alembert pour les séries entières s'applique à une série $\sum c_k x^k$ dont le coefficient $c_k$ de $x^k$ est non nul à partir d'un certain rang. Ici $c_{2n+1} = 3^n$ et $c_{2n} = 0$ : le quotient $\frac{c_{k+1}}{c_k}$ n'est pas défini.

**Correction.** Pour $x \neq 0$, on pose $u_n = |3^n x^{2n+1}| > 0$. Alors
$$
\frac{u_{n+1}}{u_n} = 3x^2.
$$
Si $3x^2 < 1$, c'est-à-dire $|x| < \frac{1}{\sqrt3}$, la série converge absolument (règle de d'Alembert pour les séries numériques). Si $|x| > \frac{1}{\sqrt 3}$, $u_n \to +\infty$ et la série diverge grossièrement. Donc $R = \dfrac{1}{\sqrt3}$.

On peut aussi écrire $\sum 3^n x^{2n+1} = x \sum (3x^2)^n$, série géométrique de raison $3x^2$. La ligne 4 est donc fausse elle aussi : en $x = \frac12$, par exemple, $3x^2 = \frac34 < 1$ et la série converge.

## Erreurs fréquentes
- Corriger en $R = \sqrt 3$ : on a inversé la condition $3x^2 < 1$.
- Croire que la présence de $x^{2n+1}$ change le rayon « d'un facteur 2 » : on raisonne sur la condition $3x^2 < 1$, pas sur une règle mécanique.
