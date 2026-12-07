---
id: taylor-reste-integral-calcul-1
type: calcul
titre: "Combien de termes pour approcher ln(3/2) ?"
notions: [taylor-reste-integral]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [taylor-young-global]
reponse: 'n = 7'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$ et $x \geq 0$, on note $T_n(x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k}$.

1. À l'aide de l'inégalité de Taylor-Lagrange appliquée à $g : t \mapsto \ln(1+t)$ entre $0$ et $x$, montre que, pour tout $x \geq 0$, $\lvert\ln(1+x) - T_n(x)\rvert \leq \dfrac{x^{n+1}}{n+1}$.
2. Détermine le plus petit entier $n$ pour lequel cette majoration garantit $\left\lvert\ln\frac32 - T_n\!\left(\frac12\right)\right\rvert \leq 10^{-3}$.
3. Avec la même majoration, combien de termes faudrait-il pour approcher $\ln 2 = \ln(1+1)$ à $10^{-3}$ près ? Commente.

## Indices
1. Calcule $g^{(k)}(t)$ pour $k \geq 1$ : une récurrence donne $g^{(k)}(t) = (-1)^{k-1}\frac{(k-1)!}{(1+t)^k}$.
2. Pour $t \geq 0$, majore $\lvert g^{(n+1)}(t)\rvert$ par une constante, puis simplifie $\frac{n!}{(n+1)!}$.
3. Pour la question 2, il faut $(n+1)\,2^{n+1} \geq 1000$.

## Étape clé
Le majorant $M = n!$ de $\lvert g^{(n+1)}\rvert$ vaut sur tout $[0, x]$ parce que $1 + t \geq 1$ ; la factorielle se simplifie alors avec celle de Taylor-Lagrange, et il reste $\frac{x^{n+1}}{n+1}$.

## Corrigé
**1.** $g$ est de classe $\mathcal{C}^\infty$ sur $]-1, +\infty[$. Par récurrence, $g^{(k)}(t) = (-1)^{k-1}\frac{(k-1)!}{(1+t)^k}$ pour $k \geq 1$ : c'est vrai pour $k = 1$, et dériver $(1+t)^{-k}$ donne $-k(1+t)^{-k-1}$. Donc $g(0) = 0$, $\frac{g^{(k)}(0)}{k!} = \frac{(-1)^{k-1}}{k}$, et le polynôme de Taylor de $g$ en $0$ à l'ordre $n$ est $T_n$.

Pour $t \in [0, x]$, $1 + t \geq 1$, donc $\lvert g^{(n+1)}(t)\rvert = \frac{n!}{(1+t)^{n+1}} \leq n!$. L'inégalité de Taylor-Lagrange avec $M = n!$ donne

$$
\lvert\ln(1+x) - T_n(x)\rvert \leq n!\,\frac{x^{n+1}}{(n+1)!} = \frac{x^{n+1}}{n+1} .
$$

**2.** Pour $x = \frac12$, la majoration vaut $\frac{1}{(n+1)\,2^{n+1}}$. Il faut $(n+1)\,2^{n+1} \geq 1000$. Or $7 \cdot 2^7 = 896 < 1000$ et $8 \cdot 2^8 = 2048 \geq 1000$ ; la quantité $(n+1)2^{n+1}$ étant croissante en $n$, le plus petit entier est $n = 7$.

Contrôle : $T_7\!\left(\frac12\right) = \frac12 - \frac18 + \frac1{24} - \frac1{64} + \frac1{160} - \frac1{384} + \frac1{896} \approx 0{,}40580$ et $\ln\frac32 \approx 0{,}40547$ : l'erreur, environ $3{,}4 \times 10^{-4}$, est bien inférieure à $10^{-3}$. (En fait $T_6\!\left(\frac12\right) \approx 0{,}40469$ suffit déjà, avec une erreur d'environ $7{,}8 \times 10^{-4}$ : la majoration garantit le résultat, elle n'est pas optimale.)

**3.** Pour $x = 1$, la majoration vaut $\frac{1}{n+1}$ ; il faut $n + 1 \geq 1000$, soit $n = 999$ termes. La convergence est beaucoup plus lente car $x^{n+1}$ ne décroît plus : la méthode est efficace pour $x$ petit, pas pour $x = 1$. Pour approcher $\ln 2$, mieux vaut écrire $\ln 2 = 2\ln\frac32 - \ln\frac98$ et utiliser $x = \frac12$ et $x = \frac18$.

## Erreurs fréquentes
- Majorer $\lvert g^{(n+1)}(t)\rvert$ par sa valeur en $t = x$ au lieu d'un majorant sur tout $[0, x]$ : ici le maximum est atteint en $t = 0$.
- Oublier que la somme commence à $k = 1$ et décaler $n$ d'une unité.
- Conclure que $n = 7$ est le plus petit $n$ tel que l'erreur **réelle** soit inférieure à $10^{-3}$ : la question porte sur ce que garantit la majoration.
