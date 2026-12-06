---
id: taylor-reste-integral-calcul-1
type: calcul
titre: "Combien de termes pour approcher e ?"
notions: [taylor-reste-integral]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [taylor-young-global]
reponse: 'n = 6'
origine: lemme
relecture: a-relire
---

## Énoncé
On note $S_n = \sum_{k=0}^{n} \frac{1}{k!}$.

1. À l'aide de l'inégalité de Taylor-Lagrange appliquée à $\exp$ entre $0$ et $1$, montre que $0 \leq e - S_n \leq \dfrac{3}{(n+1)!}$.
2. Détermine le plus petit entier $n$ pour lequel cette majoration garantit $e - S_n \leq 10^{-3}$.
3. Pourquoi la formule de Taylor-Young ne permettrait-elle pas de répondre ?

## Indices
1. $\exp$ est de classe $\mathcal{C}^\infty$ et toutes ses dérivées sont égales à $\exp$.
2. Sur $[0, 1]$, majore $e^t$ par $e$, puis $e$ par $3$.
3. Pour la positivité, regarde le signe du reste intégral.
4. Calcule les factorielles successives jusqu'à dépasser $3000$.

## Étape clé
La majoration $|f^{(n+1)}| \leq M$ doit valoir sur tout le segment $[0, 1]$ ; ici $M = e \leq 3$, et il faut ensuite résoudre $(n+1)! \geq 3000$.

## Corrigé
**1.** $\exp$ est de classe $\mathcal{C}^{n+1}$ sur $\mathbb{R}$ et $\exp^{(k)} = \exp$, donc $\exp^{(k)}(0) = 1$. La formule de Taylor avec reste intégral entre $0$ et $1$ donne

$$
e = S_n + \int_0^1 \frac{(1-t)^n}{n!}e^t\,\mathrm{d}t.
$$

Le reste est l'intégrale d'une fonction positive sur $[0,1]$ : $e - S_n \geq 0$. Sur $[0, 1]$, $0 < e^t \leq e \leq 3$, donc l'inégalité de Taylor-Lagrange avec $M = 3$ donne $e - S_n \leq \frac{3 \cdot 1^{n+1}}{(n+1)!} = \frac{3}{(n+1)!}$.

**2.** On cherche le plus petit $n$ tel que $\frac{3}{(n+1)!} \leq 10^{-3}$, c'est-à-dire $(n+1)! \geq 3000$. Or $5! = 120$, $6! = 720$ et $7! = 5040$. La suite des factorielles étant croissante, la condition équivaut à $n + 1 \geq 7$ : le plus petit entier est $n = 6$.

Contrôle : $S_6 = 1 + 1 + \frac12 + \frac16 + \frac1{24} + \frac1{120} + \frac1{720} = \frac{1957}{720} \approx 2{,}71806$, et $e \approx 2{,}71828$, d'où une erreur d'environ $2{,}3 \times 10^{-4}$. Pour $n = 5$, $S_5 = \frac{163}{60} \approx 2{,}71667$ et l'erreur, environ $1{,}6 \times 10^{-3}$, dépasse $10^{-3}$.

**3.** Taylor-Young dit seulement que $e^x - \sum_{k=0}^n \frac{x^k}{k!} = o(x^n)$ **quand $x \to 0$**. Elle ne fournit aucune majoration en $x = 1$, ni en aucun point fixé.

## Erreurs fréquentes
- Utiliser $M = 1$ (la valeur de $e^t$ en $0$) au lieu d'un majorant sur tout $[0,1]$.
- Confondre $n$ et $n+1$ : la condition porte sur $(n+1)!$, la réponse est $n = 6$ (sept termes, de $k = 0$ à $k = 6$).
- Majorer $e$ par $e$ lui-même : on cherche à l'approcher, il faut un majorant connu comme $3$.
