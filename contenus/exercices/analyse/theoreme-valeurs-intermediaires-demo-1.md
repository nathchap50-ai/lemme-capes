---
id: theoreme-valeurs-intermediaires-demo-1
type: demonstration
titre: "Le théorème des cordes universelles (cas de la demi-longueur)"
notions: [theoreme-valeurs-intermediaires]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction continue sur $[0,1]$ telle que $f(0) = f(1)$.

1. Montre qu'il existe $c \in \left[0, \frac12\right]$ tel que $f\left(c + \frac12\right) = f(c)$.
2. Interprète graphiquement le résultat.
3. Un cycliste parcourt 20 km en une heure (vitesse non constante). Montre qu'il existe un intervalle de 30 minutes pendant lequel il parcourt exactement 10 km.

## Indices
1. Introduis $g(x) = f\left(x + \frac12\right) - f(x)$. Sur quel intervalle est-elle définie et continue ?
2. Calcule $g(0) + g\left(\frac12\right)$.
3. Deux réels de somme nulle sont tous deux nuls ou de signes opposés.
4. Pour la question 3, applique la question 1 à $f(t) = d(t) - 20t$, où $d(t)$ est la distance parcourue à l'instant $t$ (en heures).

## Étape clé
Remarquer que $g(0) + g\left(\frac12\right) = f(1) - f(0) = 0$, ce qui donne deux valeurs de signes opposés (au sens large).

## Corrigé
**1.** Pour $x \in \left[0,\frac12\right]$, $x + \frac12 \in [0,1]$, donc $g(x) = f\left(x+\frac12\right) - f(x)$ est bien définie ; $g$ est continue sur $\left[0,\frac12\right]$ comme différence de fonctions continues (la première est la composée de $f$ et d'une fonction affine).

On a $g(0) = f\left(\frac12\right) - f(0)$ et $g\left(\frac12\right) = f(1) - f\left(\frac12\right)$, d'où
$$
g(0) + g\left(\tfrac12\right) = f(1) - f(0) = 0.
$$
- Si $g(0) = 0$, $c = 0$ convient.
- Sinon $g\left(\frac12\right) = -g(0)$ est de signe opposé à $g(0)$, et $0$ est compris entre $g(0)$ et $g\left(\frac12\right)$. Le théorème des valeurs intermédiaires, appliqué à $g$ continue sur l'intervalle $\left[0,\frac12\right]$, fournit $c \in \left]0,\frac12\right[$ tel que $g(c) = 0$.

Dans les deux cas, $f\left(c+\frac12\right) = f(c)$.

**2.** La courbe de $f$ admet une corde horizontale de longueur $\frac12$ : les points d'abscisses $c$ et $c + \frac12$ sont à la même hauteur.

**3.** Notons $d(t)$ la distance parcourue (en km) à l'instant $t \in [0,1]$ (en heures) ; $d$ est continue, $d(0) = 0$ et $d(1) = 20$. La fonction $f(t) = d(t) - 20t$ est continue et vérifie $f(0) = 0 = f(1)$. Par la question 1, il existe $c \in \left[0,\frac12\right]$ tel que $f\left(c + \frac12\right) = f(c)$, soit $d\left(c+\frac12\right) - d(c) = 20 \times \frac12 = 10$. Entre les instants $c$ et $c + \frac12$, le cycliste parcourt exactement 10 km.

## Erreurs fréquentes
- Définir $g$ sur $[0,1]$ : $f\left(x + \frac12\right)$ n'a pas de sens pour $x > \frac12$.
- Oublier le cas $g(0) = 0$, où l'on ne peut pas parler de « signes opposés » au sens strict.
- Croire que le résultat vaut pour toute longueur : il est vrai pour $\frac1n$ ($n \geq 1$ entier), mais faux par exemple pour $\frac25$ (théorème de Paul Lévy).
