---
id: variables-a-densite-calcul-1
type: calcul
titre: "Une densité polynomiale, puis la loi de -ln X"
notions: [variables-a-densite]
utilise: [loi-exponentielle]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{3}{80}\text{ ; }-\ln X\sim\mathcal{E}(3)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie par $f(t)=3t^2$ si $t\in[0,1]$ et $f(t)=0$ sinon.

1. Vérifie que $f$ est une densité de probabilité.
2. Soit $X$ de densité $f$. Calcule $E(X)$ et $V(X)$.
3. Justifie que $Y=-\ln X$ est presque sûrement bien définie, détermine sa fonction de répartition et reconnais sa loi. Que vaut $E(Y)$ ?

## Indices
1. Positivité, continuité par morceaux, intégrale égale à $1$.
2. $E(X)=\int_0^1t\cdot 3t^2\,\mathrm{d}t$ et $E(X^2)=\int_0^1t^2\cdot 3t^2\,\mathrm{d}t$.
3. König-Huygens.
4. Pour la question 3, calcule $P(Y>y)=P\left(X<e^{-y}\right)$ pour $y\geq 0$.

## Étape clé
Remarquer que $f$ est nulle hors de $[0,1]$ : toutes les intégrales sur $\mathbb{R}$ se ramènent à $[0,1]$ et convergent.

## Corrigé
**1.** $f$ est positive, continue sauf en $1$ (où elle saute de $3$ à $0$), et $\int_{-\infty}^{+\infty}f(t)\,\mathrm{d}t=\int_0^13t^2\,\mathrm{d}t=1$. C'est une densité.

**2.** $f$ est nulle hors de $[0,1]$, donc les intégrales suivantes portent sur un segment et convergent absolument :
$$
E(X)=\int_0^13t^3\,\mathrm{d}t=\frac34,\qquad E(X^2)=\int_0^13t^4\,\mathrm{d}t=\frac35.
$$
Par König-Huygens, $V(X)=\frac35-\frac{9}{16}=\frac{48-45}{80}=\frac{3}{80}$.

**3.** $P(X\leq 0)=0$, donc $X>0$ presque sûrement et $Y=-\ln X$ est bien définie (presque sûrement), à valeurs dans $[0,+\infty[$ puisque $X\leq 1$. Pour $y\geq 0$, la fonction $-\ln$ étant strictement décroissante,
$$
P(Y>y)=P\left(X<e^{-y}\right)=\int_0^{e^{-y}}3t^2\,\mathrm{d}t=e^{-3y},
$$
et $P(Y\leq y)=0$ pour $y<0$. La fonction de répartition de $Y$ est donc $y\mapsto 1-e^{-3y}$ sur $[0,+\infty[$ et $0$ avant : $Y\sim\mathcal{E}(3)$, et $E(Y)=\frac13$.

Plus généralement, si $X$ a pour densité $\alpha t^{\alpha-1}$ sur $[0,1]$ ($\alpha>0$), alors $-\ln X\sim\mathcal{E}(\alpha)$.

## Erreurs fréquentes
- Calculer $\int_0^1f(t)^2\,\mathrm{d}t$ au lieu de $\int_0^1t^2f(t)\,\mathrm{d}t$ pour $E(X^2)$.
