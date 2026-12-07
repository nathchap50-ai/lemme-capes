---
id: lemme-de-gauss-demo-1
type: demonstration
titre: "Racines rationnelles d'un polynôme à coefficients entiers"
notions: [lemme-de-gauss]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [gauss-sans-premiers-entre-eux]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 1$, des entiers $a_0, \dots, a_n$ avec $a_n \neq 0$, et $P(x) = a_n x^n + a_{n-1} x^{n-1} + \cdots + a_0$ pour $x \in \mathbb{R}$. Soit $\frac{p}{q}$ une fraction irréductible ($p \in \mathbb{Z}$, $q \in \mathbb{N}^*$, $\operatorname{pgcd}(p, q) = 1$) telle que $P\left(\frac{p}{q}\right) = 0$.

1. Montre que $p \mid a_0$ et $q \mid a_n$.
2. En déduire que l'équation $x^3 - x - 1 = 0$ n'a pas de solution rationnelle.

Tu pourras admettre que si $\operatorname{pgcd}(p, q) = 1$, alors $\operatorname{pgcd}(p, q^n) = 1$.

## Indices
1. Multiplie l'égalité $P(p/q) = 0$ par $q^n$.
2. Isole $a_0 q^n$ : tous les autres termes sont multiples de $p$.
3. Isole de même $a_n p^n$.

## Étape clé
Après multiplication par $q^n$, voir que $p$ divise $a_0 q^n$, puis appliquer Gauss avec $\operatorname{pgcd}(p, q^n) = 1$.

## Corrigé
1. En multipliant $P(p/q) = 0$ par $q^n$ :
$$
a_n p^n + a_{n-1} p^{n-1} q + \cdots + a_1 p q^{n-1} + a_0 q^n = 0.
$$
- Tous les termes sauf le dernier sont multiples de $p$ : $a_0 q^n = -p\,(a_n p^{n-1} + \cdots + a_1 q^{n-1})$, donc $p \mid a_0 q^n$. Comme $\operatorname{pgcd}(p, q^n) = 1$, le lemme de Gauss donne $p \mid a_0$.
- De même, tous les termes sauf le premier sont multiples de $q$ : $q \mid a_n p^n$, et $\operatorname{pgcd}(q, p^n) = 1$ donne $q \mid a_n$.

2. Pour $x^3 - x - 1$ : $a_3 = 1$ et $a_0 = -1$. Une racine rationnelle $p/q$ sous forme irréductible vérifierait $q \mid 1$, donc $q = 1$, et $p \mid -1$, donc $p = \pm 1$. Or $1 - 1 - 1 = -1 \neq 0$ et $-1 + 1 - 1 = -1 \neq 0$. Il n'y a pas de racine rationnelle.

## Erreurs fréquentes
- Oublier l'irréductibilité de la fraction : sans elle, Gauss ne s'applique pas ($\frac{2}{2}$ est solution de $x - 1 = 0$ et $2 \nmid -1$).
- Ne tester que les candidats positifs.
