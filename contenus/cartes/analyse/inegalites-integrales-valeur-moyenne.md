---
notions: [inegalites-integrales-valeur-moyenne]
origine: lemme
relecture: a-relire
---

## Définition de la valeur moyenne de $f$ sur $[a,b]$ {#def}
$\mu=\frac1{b-a}\int_a^bf(x)\,\mathrm{d}x$, pour $a<b$ et $f$ continue (ou continue par morceaux).

## Énoncer l'inégalité de la moyenne {#inegalite}
Si $a\leq b$ et $m\leq f\leq M$ sur $[a,b]$ : $m(b-a)\leq\int_a^bf\leq M(b-a)$.

## Énoncer l'égalité de la moyenne {#egalite}
Si $f$ est **continue** sur $[a,b]$, $a<b$, il existe $c\in[a,b]$ tel que $\int_a^bf=(b-a)f(c)$.

## Ingrédients de la preuve de l'égalité de la moyenne {#preuve-egalite}
Bornes atteintes ($m=f(x_1)$, $M=f(x_2)$), inégalité $m\leq\mu\leq M$, théorème des valeurs intermédiaires entre $x_1$ et $x_2$.

## Contre-exemple à l'égalité de la moyenne {#ce-egalite}
$f=0$ sur $[0,1[$, $f=1$ sur $[1,2]$ : valeur moyenne $\frac12$ sur $[0,2]$, jamais atteinte. La continuité est nécessaire.

## La valeur moyenne vaut-elle $\frac{f(a)+f(b)}2$ ? {#piege-moyenne}
Non en général : pour $x^2$ sur $[0,1]$, $\mu=\frac13\neq\frac12$. C'est vrai pour une fonction affine.

## Limite de $\int_0^1t^nf(t)\,\mathrm{d}t$ pour $f$ continue {#t-puissance-n}
$0$ : $\left|\int_0^1t^nf(t)\,\mathrm{d}t\right|\leq\max_{[0,1]}|f|\cdot\frac1{n+1}$.

## Encadrer $\ln\left(1+\frac1n\right)$ par une intégrale {#encadrement-ln}
$\ln\left(1+\frac1n\right)=\int_n^{n+1}\frac{\mathrm{d}t}t$ et $\frac1{n+1}\leq\frac1t\leq\frac1n$ sur $[n,n+1]$ : $\frac1{n+1}\leq\ln\left(1+\frac1n\right)\leq\frac1n$.
