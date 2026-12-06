---
notions: [limite-monotone-suites]
origine: lemme
relecture: a-relire
---

## Énoncer le théorème de la limite monotone (cas croissant) {#theoreme}
Une suite croissante et majorée converge, vers $\sup\{u_n,\ n\in\mathbb{N}\}$ ; une suite croissante non majorée tend vers $+\infty$.

## Une suite monotone a-t-elle toujours une limite ? {#monotone-limite}
Oui, finie ou infinie. Une suite croissante converge si et seulement si elle est majorée.

## Si $(u_n)$ est croissante et converge vers $\ell$, comparer $u_n$ et $\ell$ {#majoree-par-limite}
$u_n \leq \ell$ pour tout $n$ : $\ell$ est la borne supérieure des termes.

## $(u_n)$ croissante et majorée par $M$ : tend-elle vers $M$ ? {#majorant-limite}
Pas forcément : $1 - \frac{1}{n+1}$ est majorée par $2$ et tend vers $1$. On sait seulement $\lim u_n \leq M$.

## Sur quelle propriété de $\mathbb{R}$ repose le théorème ? {#borne-superieure}
La propriété de la borne supérieure. Dans $\mathbb{Q}$ il est faux : les approximations décimales de $\sqrt2$ n'ont pas de limite rationnelle.

## Idée de la preuve (cas croissant majoré) {#idee-preuve}
$\ell = \sup u_n$ ; pour $\varepsilon > 0$, $\ell - \varepsilon$ ne majore pas, donc $u_N > \ell - \varepsilon$, puis $\ell - \varepsilon < u_N \leq u_n \leq \ell$ pour $n \geq N$.

## Pourquoi $\sum_{k=1}^{n} \frac{1}{k^2}$ converge-t-elle ? {#somme-inverse-carres}
Elle est croissante et majorée par $2$, car $\frac{1}{k^2} \leq \frac{1}{k-1} - \frac1k$ pour $k \geq 2$.

## Le théorème donne-t-il la valeur de la limite ? {#existence-seulement}
Non, seulement son existence. La valeur s'obtient ensuite (point fixe, encadrement, calcul).
