---
id: series-reference-vf-1
type: vrai-faux
titre: "Un exposant qui tend trop vite vers 1"
notions: [series-reference]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [riemann-exposant-variable]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(\alpha_n)_{n\geq1}$ une suite de réels vérifiant $\alpha_n>1$ pour tout $n\geq1$ et $(\alpha_n-1)\ln n\to0$.

Vrai ou faux : la série $\sum_{n\geq1}\dfrac{1}{n^{\alpha_n}}$ diverge. Applique le résultat à $\alpha_n=1+\frac1n$ et à $\alpha_n=1+\frac{1}{\sqrt n}$.

## Indices
1. Écris $\frac{1}{n^{\alpha_n}}=\frac1n\cdot\frac{1}{n^{\alpha_n-1}}$ et $n^{\alpha_n-1}=e^{(\alpha_n-1)\ln n}$.
2. Que peux-tu dire de $n^{\alpha_n-1}$ à partir d'un certain rang ?
3. Compare les sommes partielles à celles de la série harmonique.

## Étape clé
L'hypothèse donne $n^{\alpha_n-1}\to1$, donc $n^{\alpha_n-1}\leq2$ à partir d'un rang $N_0$ : le terme général est minoré par $\frac{1}{2n}$, et les sommes partielles par celles de la série harmonique, divisées par $2$.

## Corrigé
**L'affirmation est vraie.** Pour $n\geq1$, $n^{\alpha_n-1}=e^{(\alpha_n-1)\ln n}\to e^0=1$ par continuité de $\exp$. Il existe donc un rang $N_0$ tel que $n^{\alpha_n-1}\leq2$ pour tout $n\geq N_0$, et alors

$$
\frac{1}{n^{\alpha_n}}=\frac{1}{n\cdot n^{\alpha_n-1}}\geq\frac{1}{2n} .
$$

Pour $N\geq N_0$, les termes étant positifs,

$$
\sum_{n=1}^{N}\frac{1}{n^{\alpha_n}}\geq\sum_{n=N_0}^{N}\frac{1}{2n}=\frac12\left(H_N-H_{N_0-1}\right) ,
$$

où $H_N=\sum_{n=1}^{N}\frac1n\to+\infty$ (divergence de la série harmonique). Les sommes partielles tendent vers $+\infty$ : la série diverge, bien que chaque exposant soit strictement supérieur à $1$.

**Applications.** Pour $\alpha_n=1+\frac1n$, $(\alpha_n-1)\ln n=\frac{\ln n}{n}\to0$ ; pour $\alpha_n=1+\frac1{\sqrt n}$, $(\alpha_n-1)\ln n=\frac{\ln n}{\sqrt n}\to0$ (croissances comparées). Les deux séries $\sum\frac{1}{n^{1+1/n}}$ et $\sum\frac{1}{n^{1+1/\sqrt n}}$ divergent.

**Ce qui reste vrai.** S'il existe un réel $\alpha>1$ tel que $\alpha_n\geq\alpha$ pour tout $n$, alors $0<\frac{1}{n^{\alpha_n}}\leq\frac1{n^\alpha}$ (car $n\geq1$) et la série converge : ses sommes partielles sont croissantes et majorées par $\sum_{n=1}^{+\infty}\frac{1}{n^\alpha}$. Le critère de Riemann demande un exposant **minoré par une constante** $>1$, pas seulement $>1$ terme à terme.

## Erreurs fréquentes
- Répondre « faux » en invoquant le critère de Riemann terme à terme.
- Écrire $n^{\alpha_n-1}\to1$ sans passer par $e^{(\alpha_n-1)\ln n}$ : la base $n$ tend vers $+\infty$ et l'exposant vers $0$, c'est une forme indéterminée.
- Oublier que la minoration n'est valable qu'à partir d'un rang $N_0$.
