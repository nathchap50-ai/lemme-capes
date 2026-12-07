---
id: series-de-fonctions-calcul-1
type: calcul
titre: "Intégrale de x^(−x) sur [0,1] et série des k^(−k)"
notions: [series-de-fonctions]
utilise: [taylor-reste-integral, integrales-generalisees-positives]
geste: appliquer
difficulte: 3
duree: 30
profils: []
confusions: []
reponse: '\int_0^1 x^{-x}\,\mathrm{d}x = \sum_{k=1}^{+\infty} \frac{1}{k^k}'
origine: lemme
relecture: a-relire
---

## Énoncé
On prolonge $x \mapsto x\ln x$ par continuité en $0$ par la valeur $0$, et on pose $x^{-x} = e^{-x\ln x}$ pour $x \in \,]0,1]$, prolongé par $1$ en $0$.

1. Montre que, pour tout $x \in [0,1]$, $x^{-x} = \displaystyle\sum_{n=0}^{+\infty} \frac{(-x\ln x)^n}{n!}$, et que cette série de fonctions converge normalement sur $[0,1]$.
2. Pour $n \in \mathbb{N}$, calcule $\displaystyle\int_0^1 (-x\ln x)^n\,\mathrm{d}x$.
3. Exprime $\displaystyle\int_0^1 x^{-x}\,\mathrm{d}x$ comme la somme d'une série numérique.

## Indices
1. Étudie $\varphi(x) = -x\ln x$ sur $]0,1]$ : son maximum vaut $\frac1e$.
2. Pour tout réel $y$, $e^y = \sum_{n \geq 0} \frac{y^n}{n!}$ (formule de Taylor avec reste intégral).
3. Pour le calcul d'intégrale, pose $x = e^{-t}$, puis $u = (n+1)t$, et reconnais $\int_0^{+\infty} u^n e^{-u}\,\mathrm{d}u = n!$.

## Étape clé
Le terme $\frac{(-x\ln x)^n}{n!}$ est majoré sur $[0,1]$ par $\frac{e^{-n}}{n!}$, indépendant de $x$ : la convergence normale sur le segment $[0,1]$ autorise l'intégration terme à terme, et $\int_0^1 (-x\ln x)^n\,\mathrm{d}x = \frac{n!}{(n+1)^{n+1}}$.

## Corrigé
**1.** Posons $\varphi(x) = -x\ln x$ pour $x \in \,]0,1]$ et $\varphi(0) = 0$ ; $\varphi$ est continue sur $[0,1]$ (croissances comparées en $0$). Sur $]0,1]$, $\varphi'(x) = -\ln x - 1$ s'annule en $\frac1e$ : $\varphi$ croît sur $\left[0, \frac1e\right]$, décroît ensuite, et $0 \leq \varphi \leq \varphi\!\left(\frac1e\right) = \frac1e$ sur $[0,1]$.

Pour tout réel $y$, $e^y = \sum_{n=0}^{+\infty} \frac{y^n}{n!}$ (le reste intégral de la formule de Taylor tend vers $0$). Avec $y = \varphi(x)$, on obtient $x^{-x} = e^{\varphi(x)} = \sum_{n=0}^{+\infty} \frac{\varphi(x)^n}{n!}$ pour tout $x \in [0,1]$ (en $0$, les deux membres valent $1$).

Chaque $f_n = \frac{\varphi^n}{n!}$ est continue sur $[0,1]$ et $\|f_n\|_{\infty,[0,1]} = \frac{e^{-n}}{n!}$. La série $\sum \frac{e^{-n}}{n!}$ converge (de somme $e^{1/e}$) : la convergence est normale, donc uniforme, sur $[0,1]$.

**2.** Pour $n = 0$, l'intégrale vaut $1$. Pour $n \geq 1$, la fonction $x \mapsto \varphi(x)^n$ est continue sur $[0,1]$. Le changement de variable $x = e^{-t}$, bijection de classe $C^1$ strictement décroissante de $]0, +\infty[$ sur $]0,1[$, donne, avec $\varphi(e^{-t}) = t e^{-t}$ et $\mathrm{d}x = -e^{-t}\,\mathrm{d}t$,
$$
\int_0^1 \varphi(x)^n\,\mathrm{d}x = \int_0^{+\infty} t^n e^{-nt}\,e^{-t}\,\mathrm{d}t = \int_0^{+\infty} t^n e^{-(n+1)t}\,\mathrm{d}t ,
$$
la nouvelle intégrale étant convergente puisque la première l'est (fonction continue sur un segment). Avec $u = (n+1)t$ :
$$
\int_0^1 (-x\ln x)^n\,\mathrm{d}x = \frac{1}{(n+1)^{n+1}} \int_0^{+\infty} u^n e^{-u}\,\mathrm{d}u = \frac{n!}{(n+1)^{n+1}} ,
$$
formule encore valable pour $n = 0$. (On a utilisé $\int_0^{+\infty} u^n e^{-u}\,\mathrm{d}u = n!$, qui s'obtient par intégrations par parties successives.)

**3.** La série converge uniformément sur le segment $[0,1]$ et ses termes sont continus : on peut intégrer terme à terme.
$$
\int_0^1 x^{-x}\,\mathrm{d}x = \sum_{n=0}^{+\infty} \frac{1}{n!} \cdot \frac{n!}{(n+1)^{n+1}} = \sum_{n=0}^{+\infty} \frac{1}{(n+1)^{n+1}} = \sum_{k=1}^{+\infty} \frac{1}{k^k} \approx 1{,}2913 .
$$

## Erreurs fréquentes
- Majorer $\lvert x\ln x\rvert$ par $1$ au lieu de $\frac1e$ : la convergence normale reste vraie (série $\sum \frac{1}{n!}$), mais il faut le justifier.
- Intégrer terme à terme sans citer la convergence uniforme sur le segment.
- Oublier le facteur $e^{-t}$ venant de $\mathrm{d}x$, d'où $\frac{n!}{n^{n+1}}$ au lieu de $\frac{n!}{(n+1)^{n+1}}$.
