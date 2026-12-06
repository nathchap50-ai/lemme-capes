---
id: regularite-limite-uniforme-ce-1
type: contre-exemple
titre: "Limite simple nulle, intégrales qui explosent"
notions: [regularite-limite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [integrale-limite-simple]
origine: lemme
relecture: a-relire
---

## Énoncé
Construis une suite $(f_n)_{n \geq 1}$ de fonctions **continues** sur $[0,1]$, qui converge simplement vers la fonction nulle sur $[0,1]$, et telle que $\displaystyle\int_0^1 f_n(x)\,\mathrm{d}x \to +\infty$. Vérifie toutes les propriétés.

## Indices
1. Il faut que la « masse » de $f_n$ se concentre près d'un point, avec une hauteur qui grandit, tout en laissant $f_n(x)$ tendre vers $0$ en chaque point.
2. Les fonctions $x \mapsto x(1-x)^n$ ont une intégrale facile à calculer après le changement de variable $u = 1 - x$.
3. Essaie $f_n(x) = n^3 x(1-x)^n$.

## Étape clé
Vérifier la convergence simple **en chaque point**, y compris en $0$ et en $1$, et calculer exactement l'intégrale.

## Corrigé
Soit $f_n(x) = n^3 x (1-x)^n$ pour $x \in [0,1]$ et $n \geq 1$. Chaque $f_n$ est polynomiale, donc continue.

**Convergence simple vers $0$.** $f_n(0) = 0$ et $f_n(1) = 0$ pour tout $n$. Pour $x \in \,]0,1[$ fixé, posons $q = 1 - x \in \,]0,1[$ : $n^3 q^n \to 0$ par croissances comparées (par exemple, $\frac{(n+1)^3 q^{n+1}}{n^3 q^n} \to q < 1$), donc $f_n(x) \to 0$.

**Intégrales.** Avec $u = 1 - x$ :
$$
\int_0^1 f_n(x)\,\mathrm{d}x = n^3 \int_0^1 (1 - u) u^n\,\mathrm{d}u = n^3\left(\frac{1}{n+1} - \frac{1}{n+2}\right) = \frac{n^3}{(n+1)(n+2)}.
$$
Comme $\frac{n^3}{(n+1)(n+2)} \sim n$, ces intégrales tendent vers $+\infty$.

**Conséquence.** La convergence n'est pas uniforme sur $[0,1]$ : sinon, d'après le théorème d'intégration sur un segment, $\int_0^1 f_n \to \int_0^1 0 = 0$.

Autre solution : des « triangles » $f_n$ nuls hors de $\left[0, \frac2n\right]$, affines sur $\left[0,\frac1n\right]$ et $\left[\frac1n, \frac2n\right]$, de hauteur $n^2$ en $\frac1n$. Pour $x > 0$, $f_n(x) = 0$ dès que $\frac2n \leq x$ ; $f_n(0) = 0$ ; et $\int_0^1 f_n = \frac12 \cdot \frac2n \cdot n^2 = n$ (pour $n \geq 2$).

## Erreurs fréquentes
- Proposer des fonctions non continues (indicatrices d'intervalles) alors que l'énoncé impose la continuité.
- Oublier de vérifier la convergence simple au point où la masse se concentre (ici $x = 0$).
- Choisir $f_n(x) = n^2 x(1-x)^n$ : les intégrales tendent vers $1$, pas vers $+\infty$.
