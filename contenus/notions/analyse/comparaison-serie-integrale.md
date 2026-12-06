---
id: comparaison-serie-integrale
titre: "Comparaison série-intégrale"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-termes-positifs]]", "[[integrale-segment]]"]
ouvre_sur: []
voir_aussi: ["[[integrales-generalisees-positives]]", "[[sommes-de-riemann]]", "[[fonction-logarithme]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $n_0\in\mathbb{N}$ et $f:[n_0,+\infty[\,\to\mathbb{R}$ une fonction **continue, positive et décroissante**.

1. **Encadrement local.** Pour tout entier $k\geq n_0+1$,

$$
\int_k^{k+1}f(t)\,dt\leq f(k)\leq\int_{k-1}^{k}f(t)\,dt .
$$

2. **Même nature.** La série $\sum_{n\geq n_0}f(n)$ converge si et seulement si $x\mapsto\int_{n_0}^{x}f(t)\,dt$ admet une limite finie en $+\infty$, c'est-à-dire si et seulement si l'intégrale $\int_{n_0}^{+\infty}f(t)\,dt$ converge.
3. **Encadrements globaux.** Pour $n\geq n_0$, $\int_{n_0}^{n+1}f\leq\sum_{k=n_0}^{n}f(k)\leq f(n_0)+\int_{n_0}^{n}f$. En cas de convergence, pour $n\geq n_0$, le reste vérifie $\int_{n+1}^{+\infty}f\leq\sum_{k=n+1}^{+\infty}f(k)\leq\int_{n}^{+\infty}f$.
4. **Écart série-intégrale.** La suite $w_n=\sum_{k=n_0}^{n}f(k)-\int_{n_0}^{n}f(t)\,dt$ est décroissante et positive ; elle converge vers une limite comprise entre $0$ et $f(n_0)$.

Le point 3 sert surtout à obtenir des **équivalents** de sommes partielles (série divergente) ou de restes (série convergente).

## Hypothèses à vérifier

- **Décroissance.** $f(x)=\sin^2(\pi x)$ est continue et positive sur $[1,+\infty[$, et $f(n)=0$ pour tout entier $n$ : $\sum f(n)$ converge. Pourtant $\int_1^{x}\sin^2(\pi t)\,dt=\frac{x-1}{2}-\frac{\sin(2\pi x)}{4\pi}\to+\infty$. Sans monotonie, les valeurs aux entiers ne renseignent pas sur l'intégrale (ni l'inverse).
- **Positivité.** Si $f$ est décroissante et que $f(x_1)<0$ pour un $x_1$, alors $f(n)\leq f(x_1)<0$ pour $n\geq x_1$ : $\sum f(n)$ diverge grossièrement. La positivité n'est donc pas une restriction gênante, mais elle intervient dans la preuve (monotonie de $x\mapsto\int_{n_0}^xf$).
- **Bornes des intégrales.** L'encadrement de gauche du point 1 demande $k\geq n_0+1$ pour que $[k-1,k]$ soit dans le domaine de $f$ ; c'est pourquoi $f(n_0)$ apparaît à part dans le point 3.

## Démonstration

**1.** Soit $k\geq n_0$. Pour $t\in[k,k+1]$, la décroissance donne $f(k+1)\leq f(t)\leq f(k)$. Par croissance de l'intégrale sur un intervalle de longueur $1$ : $f(k+1)\leq\int_k^{k+1}f\leq f(k)$. Les deux inégalités du point 1 en découlent (la seconde en remplaçant $k$ par $k-1$).

**3.** En sommant $\int_k^{k+1}f\leq f(k)$ pour $k$ de $n_0$ à $n$ (relation de Chasles), on obtient $\int_{n_0}^{n+1}f\leq S_n$, où $S_n=\sum_{k=n_0}^{n}f(k)$. En sommant $f(k)\leq\int_{k-1}^kf$ pour $k$ de $n_0+1$ à $n$, on obtient $S_n-f(n_0)\leq\int_{n_0}^{n}f$. L'encadrement du reste s'obtient de même en sommant de $n+1$ à $N$ puis en faisant tendre $N$ vers $+\infty$.

**2.** Notons $F(x)=\int_{n_0}^{x}f$. Comme $f\geq0$, $F$ est croissante ; elle a une limite finie en $+\infty$ si et seulement si elle est majorée, si et seulement si $(F(n))$ est majorée. D'après 3, $(S_n)$ est majorée si et seulement si $(F(n))$ l'est. On conclut avec la caractérisation des [[series-termes-positifs|séries à termes positifs]] par les sommes partielles.

**4.** $w_n-w_{n-1}=f(n)-\int_{n-1}^{n}f\leq0$ par le point 1. Et $w_n=f(n)+\sum_{k=n_0}^{n-1}\left(f(k)-\int_k^{k+1}f\right)\geq0$. Une suite décroissante minorée converge ; comme $w_{n_0}=f(n_0)$, sa limite est dans $[0,f(n_0)]$.

## Exemples et contre-exemples

- **Riemann.** Pour $\alpha>0$, $t\mapsto t^{-\alpha}$ est continue, positive, décroissante sur $[1,+\infty[$, et $\int_1^xt^{-\alpha}\,dt$ vaut $\ln x$ si $\alpha=1$, $\frac{x^{1-\alpha}-1}{1-\alpha}$ sinon : limite finie si et seulement si $\alpha>1$. On retrouve le critère des [[series-reference|séries de Riemann]].
- **Série harmonique.** $\ln(n+1)\leq H_n\leq1+\ln n$, donc $H_n\sim\ln n$. La suite $H_n-\ln n$ converge vers la constante d'Euler $\gamma\approx0{,}577$.
- **Reste de $\sum\frac1{k^2}$.** $\frac{1}{n+1}\leq\sum_{k=n+1}^{+\infty}\frac1{k^2}\leq\frac1n$, donc ce reste est équivalent à $\frac1n$.
- **$\sum_{n\geq2}\frac{1}{n\ln n}$ diverge** : $t\mapsto\frac{1}{t\ln t}$ est continue, positive et décroissante sur $[2,+\infty[$, et $\int_2^x\frac{dt}{t\ln t}=\ln(\ln x)-\ln(\ln2)\to+\infty$. Pourtant $\frac1{n\ln n}=o\left(\frac1n\right)$ : aucune comparaison avec une série de Riemann ne conclut ici.

## Erreurs classiques

- **Oublier de vérifier la décroissance** (ou la vérifier seulement « à l'œil ») : c'est elle qui fait marcher l'encadrement.
- **Écrire $\sum_{n=1}^{+\infty}f(n)=\int_1^{+\infty}f$** : les deux ont même nature, pas même valeur ($\sum_{n\geq1}\frac{1}{n^2}=\frac{\pi^2}{6}$ et $\int_1^{+\infty}\frac{dt}{t^2}=1$).
- **Se tromper de bornes** dans l'encadrement (décaler de $1$ dans le mauvais sens) : un dessin des rectangles sous et sur la courbe évite l'erreur.
- **Confondre avec les sommes de Riemann** : ici le pas est fixe ($1$) et l'intervalle s'agrandit ; dans une somme de Riemann, l'intervalle est fixe et le pas tend vers $0$.

## À l'oral

**Bac+5.** L'encadrement $\ln(n+1)\leq\sum_{k=1}^{n}\frac1k\leq1+\ln n$, par comparaison d'aires de rectangles et de l'aire sous la courbe de $t\mapsto\frac1t$, est un exercice classique de terminale. Il trouve sa place dans la leçon 34 (fonctions logarithmes), la leçon 37 (intégrales, primitives, en application de la croissance de l'intégrale) et la leçon 38 (calculs approchés d'intégrales, méthode des rectangles). Développement possible : l'encadrement de $H_n$, l'équivalent $H_n\sim\ln n$ et la convergence de $H_n-\ln n$. Le dessin des rectangles est attendu au tableau.

**Bac+3.** Le sujet 2026 (épreuve 1, exercice 2, question 7) faisait établir la convergence de $H_n-\ln n$. À l'oral, on attend l'énoncé complet (continuité, positivité, décroissance), sa preuve par encadrement, et son usage pour retrouver le critère de Riemann ou obtenir un équivalent.

## Pour aller plus loin

Les séries de Bertrand $\sum\frac{1}{n^\alpha(\ln n)^\beta}$ se traitent ainsi pour $\alpha=1$ : convergence si et seulement si $\beta>1$. Pour $\alpha\neq1$, une comparaison avec une série de Riemann suffit.
