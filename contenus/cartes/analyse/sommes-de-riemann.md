---
notions: [sommes-de-riemann]
origine: lemme
relecture: a-relire
---

## Énoncer le théorème des sommes de Riemann sur $[0,1]$ {#enonce-01}
Si $f$ est continue sur $[0,1]$ : $\frac1n\sum_{k=1}^nf\!\left(\frac kn\right)\to\int_0^1f(x)\,\mathrm{d}x$ quand $n\to+\infty$ (de même avec $\sum_{k=0}^{n-1}$).

## Somme de Riemann à gauche sur $[a,b]$ {#gauche-ab}
$R_n(f)=\frac{b-a}{n}\sum_{k=0}^{n-1}f\!\left(a+k\frac{b-a}{n}\right)$, qui tend vers $\int_a^bf$ si $f$ est continue sur $[a,b]$.

## Erreur de la méthode des rectangles pour $f$ de classe $C^1$ {#erreur-c1}
$\left|R_n(f)-\int_a^bf\right|\leq\frac{(b-a)^2M_1}{2n}$ avec $M_1=\max_{[a,b]}|f'|$.

## Encadrement pour $f$ croissante {#monotone}
$R_n(f)\leq\int_a^bf\leq R'_n(f)$ (gauche, droite), et $R'_n(f)-R_n(f)=\frac{(b-a)(f(b)-f(a))}{n}$.

## Limite de $\sum_{k=1}^n\frac{n}{n^2+k^2}$ {#ex-pi-4}
$\frac1n\sum_{k=1}^n\frac{1}{1+(k/n)^2}\to\int_0^1\frac{\mathrm{d}x}{1+x^2}=\frac\pi4$.

## Limite de $\sum_{k=1}^n\frac{1}{n+k}$ {#ex-ln2}
$\ln 2$, et non $0$ : c'est $\frac1n\sum_{k=1}^n\frac1{1+k/n}$, somme de Riemann de $x\mapsto\frac1{1+x}$ sur $[0,1]$.

## Somme de Riemann ou série de Riemann ? {#serie-somme}
Somme de Riemann : $\frac{b-a}n\sum f(x_k)$, approche une intégrale. Série de Riemann : $\sum\frac1{n^\alpha}$, étudiée avec les séries numériques. Aucun rapport entre les deux, malgré le nom.

## Réflexe pour reconnaître une somme de Riemann {#reflexe}
Factoriser par $\frac1n$ et écrire le terme général comme $f(k/n)$ pour une fonction $f$ continue sur $[0,1]$ ne dépendant pas de $n$.
