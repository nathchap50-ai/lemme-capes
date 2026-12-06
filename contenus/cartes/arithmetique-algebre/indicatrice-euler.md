---
notions: [indicatrice-euler]
origine: lemme
relecture: a-relire
---

## Définis l'indicatrice d'Euler $\varphi(n)$ {#definition}
Pour $n \in \mathbb{N}^*$, le nombre d'entiers $k \in \llbracket 1, n \rrbracket$ premiers avec $n$. C'est aussi le cardinal de $(\mathbb{Z}/n\mathbb{Z})^\times$.

## Que vaut $\varphi(p^\alpha)$ ($p$ premier, $\alpha \geq 1$) ? {#puissance}
$p^\alpha - p^{\alpha-1}$ : on retire les $p^{\alpha-1}$ multiples de $p$. Par exemple $\varphi(8) = 4$.

## Quand a-t-on $\varphi(mn) = \varphi(m)\varphi(n)$ ? {#multiplicativite}
Quand $\operatorname{pgcd}(m, n) = 1$ (théorème chinois). Sinon : $\varphi(4) = 2 \neq \varphi(2)^2$.

## Formule de $\varphi(n)$ à partir de la décomposition $n = \prod p_i^{\alpha_i}$ {#formule}
$\varphi(n) = n \prod_i \left(1 - \frac{1}{p_i}\right)$. Ainsi $\varphi(12) = 12 \times \frac12 \times \frac23 = 4$.

## Énonce le théorème d'Euler {#euler}
Si $\operatorname{pgcd}(a, n) = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$. C'est Lagrange dans $(\mathbb{Z}/n\mathbb{Z})^\times$.

## Que vaut $\sum_{d \mid n} \varphi(d)$ ? {#somme}
$n$ : on classe les éléments de $\mathbb{Z}/n\mathbb{Z}$ selon leur ordre $d$ ; il y en a $\varphi(d)$ d'ordre $d$.
