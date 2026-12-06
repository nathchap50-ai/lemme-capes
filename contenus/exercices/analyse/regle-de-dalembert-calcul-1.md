---
id: regle-de-dalembert-calcul-1
type: calcul
titre: "Une série avec factorielles et paramètre"
notions: [regle-de-dalembert]
geste: appliquer
difficulte: 3
duree: 20
profils: []
confusions: []
reponse: '0<x<e'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x>0$ et $n\geq1$, on pose $u_n(x)=\dfrac{n!\,x^n}{n^n}$. Détermine l'ensemble des réels $x>0$ pour lesquels la série $\sum_{n\geq1}u_n(x)$ converge.

## Indices
1. Calcule et simplifie $\frac{u_{n+1}(x)}{u_n(x)}$.
2. Rappelle la limite de $\left(1+\frac1n\right)^n$.
3. Dans le cas douteux, montre que $\left(1+\frac1n\right)^n\leq e$ grâce à $\ln(1+t)\leq t$, et déduis-en le sens de variation de $(u_n)$.

## Étape clé
Le cas limite $x=e$, où la règle ne conclut pas : il faut un argument supplémentaire, ici la croissance de $(u_n(e))$.

## Corrigé
Soit $x>0$. Les termes sont strictement positifs et

$$
\frac{u_{n+1}(x)}{u_n(x)}=\frac{(n+1)!\,x^{n+1}}{(n+1)^{n+1}}\cdot\frac{n^n}{n!\,x^n}=x\,\frac{(n+1)\,n^n}{(n+1)^{n+1}}=x\left(\frac{n}{n+1}\right)^n=\frac{x}{\left(1+\frac1n\right)^n}.
$$

Comme $\left(1+\frac1n\right)^n=\exp\left(n\ln\left(1+\frac1n\right)\right)$ et $n\ln\left(1+\frac1n\right)\to1$, le rapport tend vers $\frac{x}{e}$.

- Si $0<x<e$, $\frac xe<1$ : la série converge (règle de d'Alembert).
- Si $x>e$, $\frac xe>1$ : la série diverge grossièrement.
- Si $x=e$, le rapport tend vers $1$ : cas douteux. Pour tout $n\geq1$, $\ln\left(1+\frac1n\right)\leq\frac1n$, donc $\left(1+\frac1n\right)^n\leq e$ et $\frac{u_{n+1}(e)}{u_n(e)}\geq1$. La suite $(u_n(e))$ est croissante et positive, donc $u_n(e)\geq u_1(e)=e$ : elle ne tend pas vers $0$ et la série diverge grossièrement.

La série converge si et seulement si $0<x<e$.

## Erreurs fréquentes
- Mal simplifier $\frac{n^n}{(n+1)^{n+1}}$ : il vaut $\frac{1}{n+1}\left(\frac{n}{n+1}\right)^n$.
- Croire que $\left(1+\frac1n\right)^n\to1$ (« $1^\infty=1$ ») : c'est une forme indéterminée, la limite est $e$.
- Conclure à la convergence ou à la divergence en $x=e$ directement par la règle.
