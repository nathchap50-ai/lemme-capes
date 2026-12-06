---
notions: [suites-extraites]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'une extractrice ? {#extractrice}
Une application $\varphi : \mathbb{N} \to \mathbb{N}$ **strictement croissante**. La suite $(u_{\varphi(n)})_{n\in\mathbb{N}}$ est une suite extraite de $(u_n)$.

## Quelle inégalité vérifie toute extractrice $\varphi$ ? {#phi-n-geq-n}
$\varphi(n) \geq n$ pour tout $n \in \mathbb{N}$, par récurrence : $\varphi(n+1) > \varphi(n) \geq n$ et $\varphi(n+1)$ est entier.

## Si $u_n \to \ell$, que dire des suites extraites ? {#extraites-limite}
Toutes ont pour limite $\ell$ (y compris pour $\ell = \pm\infty$).

## Comment prouver qu'une suite n'a pas de limite avec des suites extraites ? {#divergence}
Exhiber deux suites extraites de limites différentes, ou une suite extraite sans limite. Exemple : $(-1)^n + \frac{1}{n}$, termes pairs vers $1$, impairs vers $-1$.

## $(u_{2n})$ et $(u_{2n+1})$ convergent : $(u_n)$ converge-t-elle ? {#pairs-impairs}
Seulement si les deux limites sont **égales** ; alors $(u_n)$ tend vers cette limite commune. Contre-exemple sinon : $(-1)^n$.

## Énoncer le théorème de Bolzano-Weierstrass {#bolzano-weierstrass}
Toute suite **réelle bornée** admet une suite extraite convergente.

## Idée de la preuve de Bolzano-Weierstrass {#preuve-bw}
Dichotomie : on garde à chaque étape une moitié de segment contenant $u_n$ pour une infinité d'indices ; les bornes forment deux suites adjacentes, et on choisit des indices strictement croissants dans les segments successifs.

## La réciproque de Bolzano-Weierstrass est-elle vraie ? {#reciproque-bw}
Non : $u_n = n$ pour $n$ pair et $u_n = 0$ pour $n$ impair n'est pas bornée, mais $(u_{2n+1})$ converge vers $0$.

## Une suite alternée peut-elle converger ? {#alternee}
Oui : $\frac{(-1)^n}{n} \to 0$. Seule une limite **non nulle** est exclue pour une suite qui change de signe à chaque rang.
