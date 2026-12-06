---
id: series-numeriques-annale-1
type: annale-question
titre: "La somme des inverses des factorielles vaut e"
notions: [series-numeriques]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [suite-confondue-avec-serie]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques bac+5, session 2026, première épreuve écrite, partie III (irrationalité de e), question 22"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 10
---

## Énoncé
On utilise les propriétés usuelles de la fonction exponentielle et on note $e=\exp(1)$. Pour $n\in\mathbb{N}$, on pose

$$
S_n=\sum_{k=0}^{n}\frac{1}{k!}\qquad\text{et}\qquad J_n=\int_0^1\frac{(1-t)^n}{n!}\,e^t\,dt .
$$

1. Montre que pour tout $n\in\mathbb{N}$, $0<J_n\leq\dfrac{e}{(n+1)!}$.
2. Montre que pour tout $n\in\mathbb{N}$, $J_{n+1}=J_n-\dfrac{1}{(n+1)!}$.
3. En déduire que $e=S_n+J_n$ pour tout $n\in\mathbb{N}$.
4. Conclus que la série $\sum\frac{1}{n!}$ converge et donne sa somme.

## Indices
1. Sur $[0,1]$, encadre $e^t$ entre $1$ et $e$, et calcule $\int_0^1(1-t)^n\,dt$.
2. Intègre $J_{n+1}$ par parties en dérivant $t\mapsto\frac{(1-t)^{n+1}}{(n+1)!}$.
3. Raisonne par récurrence sur $n$, en calculant $J_0$.
4. La question demande la convergence de la suite $(S_n)$ : utilise l'encadrement de la question 1.

## Étape clé
La question 4 porte sur la suite des sommes partielles $(S_n)$, pas sur le terme général $\frac{1}{n!}$ : c'est l'encadrement $0<e-S_n\leq\frac{e}{(n+1)!}$ qui conclut.

## Corrigé
1. Soit $n\in\mathbb{N}$. Pour $t\in[0,1]$, $0\leq(1-t)^n$ et $1\leq e^t\leq e$ (croissance de $\exp$), donc $0\leq\frac{(1-t)^n}{n!}e^t\leq\frac{e\,(1-t)^n}{n!}$. Par croissance de l'intégrale,

$$
J_n\leq\frac{e}{n!}\int_0^1(1-t)^n\,dt=\frac{e}{n!}\cdot\frac{1}{n+1}=\frac{e}{(n+1)!}.
$$

De plus, $t\mapsto\frac{(1-t)^n}{n!}e^t$ est continue, positive sur $[0,1]$ et non identiquement nulle (elle vaut $\frac1{n!}$ en $0$), donc $J_n>0$.

2. Soit $n\in\mathbb{N}$. Les fonctions $t\mapsto\frac{(1-t)^{n+1}}{(n+1)!}$ et $\exp$ sont de classe $C^1$ sur $[0,1]$, et la dérivée de la première est $t\mapsto-\frac{(1-t)^n}{n!}$. Par intégration par parties,

$$
J_{n+1}=\left[\frac{(1-t)^{n+1}}{(n+1)!}e^t\right]_0^1+\int_0^1\frac{(1-t)^n}{n!}e^t\,dt=\left(0-\frac{1}{(n+1)!}\right)+J_n .
$$

3. Pour $n=0$ : $J_0=\int_0^1e^t\,dt=e-1$ et $S_0=1$, donc $S_0+J_0=e$. Si $S_n+J_n=e$ pour un certain $n$, alors

$$
S_{n+1}+J_{n+1}=S_n+\frac{1}{(n+1)!}+J_n-\frac{1}{(n+1)!}=S_n+J_n=e .
$$

Par récurrence, $e=S_n+J_n$ pour tout $n\in\mathbb{N}$.

4. D'après 1 et 3, pour tout $n$, $0<e-S_n=J_n\leq\frac{e}{(n+1)!}$. Comme $\frac{e}{(n+1)!}\to0$, le théorème d'encadrement donne $S_n\to e$. La suite des sommes partielles converge : la série $\sum\frac{1}{n!}$ converge et

$$
\sum_{n=0}^{+\infty}\frac{1}{n!}=e .
$$

## Barème
Question 1 : signe et croissance de l'intégrale nommés (2 points). Question 2 : hypothèses de l'intégration par parties, calcul du crochet (2 points). Question 3 : initialisation et hérédité (2 points). Question 4 : conclusion sur la suite des sommes partielles (2 points).

## Erreurs fréquentes
- Conclure à la question 4 par « $\frac1{n!}\to0$ donc la série converge ».
- Oublier de mentionner la positivité de l'intégrande avant d'invoquer la croissance de l'intégrale.
- Se tromper de signe dans le crochet : en $t=1$ il vaut $0$, en $t=0$ il vaut $\frac{1}{(n+1)!}$, que l'on soustrait.
- Écrire $\sum_{n=0}^{+\infty}\frac1{n!}$ dès la question 3, avant d'avoir établi la convergence.
