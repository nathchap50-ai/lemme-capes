---
id: variables-discretes
titre: "Variables aléatoires discrètes : loi, espérance, variance"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variance-ecart-type]]", "[[series-absolument-convergentes]]"]
ouvre_sur: ["[[loi-geometrique]]", "[[loi-de-poisson]]"]
voir_aussi: ["[[espaces-probabilises-generaux]]", "[[esperance]]", "[[series-termes-positifs]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(\Omega,\mathcal{A},P)$ un espace probabilisé. Une **variable aléatoire discrète** est une application $X:\Omega\to\mathbb{R}$ dont l'ensemble des valeurs $X(\Omega)$ est fini ou dénombrable, et telle que $(X=x)\in\mathcal{A}$ pour tout $x\in X(\Omega)$. Sa **loi** est la famille $\big(P(X=x)\big)_{x\in X(\Omega)}$, de réels positifs de somme $1$.

On dit que $X$ **admet une espérance** si la famille $\big(x\,P(X=x)\big)_{x\in X(\Omega)}$ est sommable, c'est-à-dire (pour $X(\Omega)=\{x_n,\ n\in\mathbb{N}\}$) si la série $\sum x_nP(X=x_n)$ est **absolument convergente** ; on pose alors $E(X)=\sum_{n=0}^{+\infty}x_nP(X=x_n)$. L'absolue convergence garantit que la somme ne dépend pas de l'ordre d'énumération (voir [[series-absolument-convergentes]]).

## Énoncé

1. **Transfert.** $f(X)$ admet une espérance si et seulement si $\sum f(x_n)P(X=x_n)$ converge absolument, et alors $E(f(X))=\sum_{n}f(x_n)P(X=x_n)$.
2. Linéarité, positivité et croissance de l'espérance restent vraies pour les variables qui admettent une espérance. Si $|X|\leq Y$ et $Y$ admet une espérance, $X$ aussi.
3. Si $X$ admet un moment d'ordre $2$ ($E(X^2)$ finie), alors $X$ admet une espérance et une variance, et $V(X)=E(X^2)-E(X)^2$.
4. Pour $X$ à valeurs dans $\mathbb{N}$ : $E(X)=\sum_{k=1}^{+\infty}P(X\geq k)$, dans $[0,+\infty]$.

## Exemples et contre-exemples

- **Sans espérance.** $P(X=n)=\frac{1}{n(n+1)}$ pour $n\in\mathbb{N}^*$ définit une loi (somme télescopique égale à $1$), mais $\sum n\cdot\frac{1}{n(n+1)}=\sum\frac{1}{n+1}$ diverge : $X$ n'admet pas d'espérance.
- **Espérance sans variance.** $P(X=n)=\frac{c}{n^3}$ pour $n\geq 1$, avec $c=1/\sum_{k\geq 1}k^{-3}$ : $E(X)$ est finie mais $\sum n^2\cdot\frac{c}{n^3}$ diverge.
- Lois usuelles : [[loi-geometrique]] et [[loi-de-poisson]].

## Erreurs classiques

- Écrire $E(X)=\sum x_nP(X=x_n)$ sans justifier la convergence (absolue).
- Manipuler des sommes infinies (interversion, réindexation) avant d'avoir établi leur convergence.
- Croire que toute variable discrète a une espérance.

## À l'oral

Leçon 03 (variables aléatoires discrètes) : c'est le cadre du programme bac+5 pour les lois géométrique et de Poisson. Au lycée, les variables aléatoires sont finies, à l'exception de la loi géométrique étudiée dans l'option Mathématiques complémentaires sans théorie générale des séries.
