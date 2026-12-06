---
id: variables-a-densite-calcul-1
type: calcul
titre: "Espérance et variance d'une densité polynomiale"
notions: [variables-a-densite]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '\frac{3}{80}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie par $f(t)=3t^2$ si $t\in[0,1]$ et $f(t)=0$ sinon.

1. Vérifie que $f$ est une densité de probabilité.
2. Soit $X$ de densité $f$. Calcule $E(X)$ et $V(X)$.

## Indices
1. Positivité, continuité par morceaux, intégrale égale à $1$.
2. $E(X)=\int_0^1t\cdot 3t^2\,\mathrm{d}t$ et $E(X^2)=\int_0^1t^2\cdot 3t^2\,\mathrm{d}t$.
3. König-Huygens.

## Étape clé
Remarquer que $f$ est nulle hors de $[0,1]$ : toutes les intégrales sur $\mathbb{R}$ se ramènent à $[0,1]$ et convergent.

## Corrigé
**1.** $f$ est positive, continue sauf en $1$ (où elle saute de $3$ à $0$), et $\int_{-\infty}^{+\infty}f(t)\,\mathrm{d}t=\int_0^13t^2\,\mathrm{d}t=1$. C'est une densité.

**2.** $f$ est nulle hors de $[0,1]$, donc les intégrales suivantes portent sur un segment et convergent absolument :
$$
E(X)=\int_0^13t^3\,\mathrm{d}t=\frac34,\qquad E(X^2)=\int_0^13t^4\,\mathrm{d}t=\frac35.
$$
Par König-Huygens, $V(X)=\frac35-\frac{9}{16}=\frac{48-45}{80}=\frac{3}{80}$.

## Erreurs fréquentes
- Calculer $\int_0^1f(t)^2\,\mathrm{d}t$ au lieu de $\int_0^1t^2f(t)\,\mathrm{d}t$ pour $E(X^2)$.
