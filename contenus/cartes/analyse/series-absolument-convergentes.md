---
notions: [series-absolument-convergentes]
origine: lemme
relecture: a-relire
---

## Définis une série absolument convergente, puis une série semi-convergente. {#definition}
$\sum u_n$ est absolument convergente si $\sum|u_n|$ converge. Semi-convergente : convergente sans être absolument convergente.

## Lien entre convergence absolue et convergence ? {#absolue-implique}
Absolument convergente $\Rightarrow$ convergente, avec $\left|\sum_{n=0}^{+\infty}u_n\right|\leq\sum_{n=0}^{+\infty}|u_n|$. La réciproque est fausse.

## Exemple de série semi-convergente ? {#semi-convergente}
$\sum_{n\geq1}\frac{(-1)^n}{n}$ : elle converge (sommes partielles paires et impaires adjacentes), mais $\sum\frac1n$ diverge.

## Idée de la preuve de « absolument convergente implique convergente » dans $\mathbb{R}$ ? {#preuve-reel}
$u_n=u_n^+-u_n^-$ avec $0\leq u_n^\pm\leq|u_n|$ ; comparaison de séries à termes positifs, puis linéarité.

## Et dans $\mathbb{C}$ ? {#preuve-complexe}
$|\operatorname{Re}(u_n)|\leq|u_n|$ et $|\operatorname{Im}(u_n)|\leq|u_n|$ : on se ramène au cas réel.

## Critère pratique de convergence absolue ? {#critere-domination}
Si $u_n=O(v_n)$ avec $v_n\geq0$ et $\sum v_n$ convergente, alors $\sum u_n$ converge absolument.

## Pourquoi la convergence absolue intervient-elle dans la définition de l'espérance d'une variable discrète ? {#esperance}
Elle garantit que la somme $\sum x_kP(X=x_k)$ ne dépend pas de l'ordre des termes.
