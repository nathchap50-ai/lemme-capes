---
notions: [algorithmes-suites]
origine: lemme
relecture: a-relire
---

## Les trois algorithmes sur une suite $u_{n+1} = f(u_n)$ {#trois}
Calcul du terme $u_n$ (boucle bornée), calcul d'une somme (accumulateur), recherche d'un seuil (boucle non bornée).

## Calculer $u_n$ {#terme}
`u = u0`, puis `for k in range(n): u = f(u)` : $n$ passages, chacun fait avancer d'un rang. Pour $n = 0$, on renvoie $u_0$.

## Calculer $u_0 + u_1 + \dots + u_n$ {#somme}
`s = u` avant la boucle compte $u_0$ ; puis, à chaque passage, on met `u` à jour et on l'ajoute à `s`. La somme a $n + 1$ termes.

## Algorithme de seuil : quand s'arrête-t-il ? {#seuil}
Seulement si le seuil est atteint : il faut un argument mathématique (par exemple $1{,}05^n \to +\infty$). La fonction renvoie le **rang** `n`, pas le terme.

## Fibonacci sans variable auxiliaire {#fibonacci}
`a, b = 1, 1`, puis `a, b = b, a + b` à chaque passage : le membre de droite est évalué en entier avant l'affectation.

## Le capital à 5 % par an double au bout de combien d'années ? {#doublement}
15 ans : $1{,}05^{14} \approx 1{,}980$ et $1{,}05^{15} \approx 2{,}079$.
