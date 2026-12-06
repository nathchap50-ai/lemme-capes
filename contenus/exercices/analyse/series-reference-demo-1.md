---
id: series-reference-demo-1
type: demonstration
titre: "Critère de Riemann par les accroissements finis"
notions: [series-reference]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [terme-general-vers-zero-donc-converge]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\alpha\in\mathbb{R}$ et, pour $N\geq1$, $S_N=\sum_{n=1}^{N}\dfrac{1}{n^\alpha}$.

1. Traite le cas $\alpha\leq1$ : montre que $(S_N)$ tend vers $+\infty$. Tu pourras utiliser la divergence de la série harmonique.
2. On suppose $\alpha>1$. Montre que pour tout $n\geq2$,

$$
\frac{1}{n^\alpha}\leq\frac{1}{\alpha-1}\left(\frac{1}{(n-1)^{\alpha-1}}-\frac{1}{n^{\alpha-1}}\right).
$$

3. En déduire que $\sum_{n\geq1}\frac1{n^\alpha}$ converge et que sa somme est inférieure ou égale à $\frac{\alpha}{\alpha-1}$.

## Indices
1. Pour $\alpha\leq1$ et $n\geq1$, compare $n^\alpha$ et $n$.
2. Applique le théorème des accroissements finis à $f:t\mapsto t^{1-\alpha}$ sur $[n-1,n]$.
3. Majore $c^{-\alpha}$ pour $c\in\,]n-1,n[$ en utilisant la décroissance de $t\mapsto t^{-\alpha}$.
4. Somme l'inégalité de $n=2$ à $N$ : le membre de droite télescope ; conclus avec une suite croissante majorée.

## Étape clé
Le sens de l'inégalité à la question 2 : on a besoin de minorer $c^{-\alpha}$ par $n^{-\alpha}$, ce qui vient de $c<n$ et de la décroissance de $t\mapsto t^{-\alpha}$ (car $\alpha>0$).

## Corrigé
1. Si $\alpha\leq1$, pour tout $n\geq1$, $n^\alpha\leq n^1$ (car $n\geq1$ et $t\mapsto n^t=e^{t\ln n}$ est croissante), donc $\frac1{n^\alpha}\geq\frac1n$. Ainsi $S_N\geq H_N=\sum_{n=1}^{N}\frac1n$. Comme $H_N\to+\infty$, on obtient $S_N\to+\infty$ par comparaison : la série diverge.

2. Soit $n\geq2$ et $f:t\mapsto t^{1-\alpha}$, dérivable sur $]0,+\infty[$ de dérivée $f'(t)=(1-\alpha)t^{-\alpha}$. Comme $f$ est continue sur $[n-1,n]$ et dérivable sur $]n-1,n[$ (avec $n-1\geq1>0$), le théorème des accroissements finis fournit $c\in\,]n-1,n[$ tel que

$$
f(n)-f(n-1)=(1-\alpha)c^{-\alpha},\quad\text{soit}\quad(n-1)^{1-\alpha}-n^{1-\alpha}=(\alpha-1)c^{-\alpha}.
$$

Comme $\alpha>0$, $t\mapsto t^{-\alpha}$ est décroissante sur $]0,+\infty[$ et $c<n$, donc $c^{-\alpha}\geq n^{-\alpha}$. Avec $\alpha-1>0$ :

$$
(n-1)^{1-\alpha}-n^{1-\alpha}\geq(\alpha-1)\,n^{-\alpha},
$$

ce qui donne l'inégalité demandée après division par $\alpha-1>0$.

3. Pour $N\geq2$, en sommant de $n=2$ à $N$ :

$$
S_N=1+\sum_{n=2}^{N}\frac1{n^\alpha}\leq1+\frac{1}{\alpha-1}\left(1-\frac{1}{N^{\alpha-1}}\right)\leq1+\frac1{\alpha-1}=\frac{\alpha}{\alpha-1}.
$$

L'inégalité vaut aussi pour $N=1$ ($S_1=1$). La suite $(S_N)$ est croissante (ses termes ajoutés sont positifs) et majorée par $\frac{\alpha}{\alpha-1}$ : elle converge, et sa limite vérifie $\sum_{n=1}^{+\infty}\frac{1}{n^\alpha}\leq\frac{\alpha}{\alpha-1}$ par passage à la limite dans les inégalités larges.

## Barème
Question 1 (3 points), question 2 : hypothèses des accroissements finis et sens des inégalités (4 points), question 3 : télescopage et théorème de la limite monotone (3 points).

## Erreurs fréquentes
- Écrire « $\frac1{n^\alpha}\to0$ donc la série converge ».
- Inverser l'inégalité $c^{-\alpha}\geq n^{-\alpha}$ (oublier que la fonction est décroissante).
- Oublier que $\alpha-1>0$ au moment de diviser.
- Conclure sans mentionner la croissance de $(S_N)$.
