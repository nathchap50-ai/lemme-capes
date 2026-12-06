---
id: series-termes-positifs-annale-1
type: annale-question
titre: "Encadrer une suite d'intégrales et sommer la série"
notions: [series-termes-positifs]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [suite-confondue-avec-serie, comparaison-sans-signe]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques bac+3, session 2026, première épreuve écrite, exercice 2, questions 3a et 3b"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 3
---

## Énoncé
On pose $I_0=1$ et, pour tout entier $n\geq1$,

$$
I_n=\int_0^1\frac{dx}{\prod_{k=1}^{n}(x+k)} .
$$

On admet que $\sum_{n=0}^{+\infty}\frac{1}{n!}=e$.

1. Montre que pour tout $n\in\mathbb{N}$, $\dfrac{1}{(n+1)!}\leq I_n\leq\dfrac{1}{n!}$.
2. En déduire que la série de terme général $I_n$ converge.
3. Trouve un réel $\alpha$ tel que $\alpha-1\leq\sum_{n=0}^{+\infty}I_n\leq\alpha$.

## Indices
1. Pour $x\in[0,1]$ et $k\geq1$, encadre $x+k$ entre deux entiers, puis multiplie les inégalités (en disant pourquoi c'est permis).
2. Passe à l'inverse, puis intègre sur $[0,1]$ ; n'oublie pas le cas $n=0$.
3. Pour la question 2, la convergence de $I_n$ vers $0$ ne suffit pas : utilise la majoration et le signe.
4. Pour la question 3, calcule $\sum_{n=0}^{+\infty}\frac{1}{(n+1)!}$ à l'aide de $e$.

## Étape clé
À la question 2, il faut une comparaison de séries **à termes positifs** (la minoration $I_n\geq\frac{1}{(n+1)!}>0$ fournit le signe), et non la seule limite de $(I_n)$.

## Corrigé
1. Pour $n=0$ : $\frac1{1!}=1=I_0=\frac1{0!}$. Soit $n\geq1$ et $x\in[0,1]$. Pour tout $k\in\llbracket1,n\rrbracket$, $0<k\leq x+k\leq k+1$. Ces $n$ inégalités portent sur des réels strictement positifs ; en les multipliant :

$$
n!=\prod_{k=1}^{n}k\leq\prod_{k=1}^{n}(x+k)\leq\prod_{k=1}^{n}(k+1)=(n+1)! .
$$

La fonction inverse étant décroissante sur $]0,+\infty[$ :

$$
\frac{1}{(n+1)!}\leq\frac{1}{\prod_{k=1}^{n}(x+k)}\leq\frac{1}{n!} .
$$

Ces fonctions de $x$ sont continues sur $[0,1]$ ; par croissance de l'intégrale sur $[0,1]$, intervalle de longueur $1$, on obtient $\frac{1}{(n+1)!}\leq I_n\leq\frac1{n!}$.

2. Pour tout $n$, $0\leq I_n\leq\frac1{n!}$. La série $\sum\frac1{n!}$ converge. Par comparaison de séries **à termes positifs**, la série $\sum I_n$ converge.

3. Les séries $\sum\frac{1}{(n+1)!}$, $\sum I_n$ et $\sum\frac{1}{n!}$ convergent, et l'encadrement de la question 1 passe aux sommes partielles puis à la limite :

$$
\sum_{n=0}^{+\infty}\frac{1}{(n+1)!}\leq\sum_{n=0}^{+\infty}I_n\leq\sum_{n=0}^{+\infty}\frac{1}{n!}=e .
$$

Or $\sum_{n=0}^{+\infty}\frac{1}{(n+1)!}=\sum_{m=1}^{+\infty}\frac{1}{m!}=e-1$. Ainsi $\alpha=e$ convient : $e-1\leq\sum_{n=0}^{+\infty}I_n\leq e$.

## Erreurs fréquentes
- Raisonner par récurrence à la question 1 : le rapport du jury signale que ce n'était pas adapté ; un argument direct suffit.
- Multiplier des inégalités sans mentionner que les facteurs sont positifs, ou intégrer sans nommer la croissance de l'intégrale.
- Conclure à la question 2 par « $I_n\to0$ donc la série converge » : le jury relève cette confusion entre la suite $(I_n)$ et la série $\sum I_n$.
- Écrire les sommes infinies de la question 3 avant d'avoir justifié la convergence de chacune des séries.
