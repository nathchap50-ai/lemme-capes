---
notions: [comparaison-gendarmes]
origine: lemme
relecture: a-relire
---

## Énoncer le théorème des gendarmes {#gendarmes}
Si $u_n \leq w_n \leq v_n$ à partir d'un certain rang et si $u_n \to \ell$ et $v_n \to \ell$ (même réel $\ell$), alors $(w_n)$ converge et $w_n \to \ell$.

## Énoncer le théorème de comparaison pour $+\infty$ {#comparaison-infini}
Si $u_n \leq v_n$ à partir d'un certain rang et $u_n \to +\infty$, alors $v_n \to +\infty$.

## $u_n < v_n$ pour tout $n$, $u_n \to \ell$, $v_n \to \ell'$ : que peut-on conclure ? {#inegalite-stricte}
Seulement $\ell \leq \ell'$. Exemple d'égalité : $0 < \frac1n$, limites toutes deux nulles.

## Pourquoi faut-il la même limite pour les deux gendarmes ? {#meme-limite}
Sinon rien ne force la convergence : $-1 \leq (-1)^n \leq 1$ et $(-1)^n$ n'a pas de limite.

## Le passage à la limite dans $u_n \leq v_n$ prouve-t-il une convergence ? {#existence}
Non : il suppose que les deux limites existent. $(-1)^n \leq 1$ ne dit rien sur la convergence de $(-1)^n$.

## Variante « à $\varepsilon_n$ près » du théorème des gendarmes {#variante}
Si $|w_n - \ell| \leq \varepsilon_n$ à partir d'un rang et $\varepsilon_n \to 0$, alors $w_n \to \ell$.

## Limite de $\frac{n!}{n^n}$ {#factorielle}
$0$ : $\frac{n!}{n^n} = \frac1n \cdot \frac2n \cdots \frac nn \leq \frac1n$.

## Limite de $\displaystyle\sum_{k=1}^{n} \frac{k}{n^2}$ {#somme-k-sur-n2}
$\frac12$ (la somme vaut $\frac{n+1}{2n}$) : une somme de $n$ termes qui tendent chacun vers $0$ ne tend pas forcément vers $0$.
