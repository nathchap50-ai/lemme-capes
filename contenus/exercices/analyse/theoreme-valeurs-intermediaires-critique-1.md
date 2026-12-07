---
id: theoreme-valeurs-intermediaires-critique-1
type: critique
titre: "Une solution, mais combien ?"
notions: [theoreme-bijection, theoreme-valeurs-intermediaires]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [tvi-donne-unicite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On demande de montrer que l'équation $\cos x = x$ admet une unique solution dans $\left[0, \frac{\pi}{2}\right]$. Voici la rédaction d'un candidat. Trouve la ligne fausse et corrige-la.

## Raisonnement
1. On pose $g(x) = \cos x - x$ ; la fonction $g$ est continue sur $\left[0,\frac{\pi}{2}\right]$.
2. On a $g(0) = 1 > 0$ et $g\left(\frac{\pi}{2}\right) = -\frac{\pi}{2} < 0$.
3. D'après le théorème des valeurs intermédiaires, $g$ s'annule en un unique point $\alpha$ de $\left]0,\frac{\pi}{2}\right[$.
4. Comme $g(\alpha) = 0$, on a $\cos \alpha = \alpha$, ce qui conclut.

## Indices
1. Que donne exactement le théorème des valeurs intermédiaires : l'existence, l'unicité, ou les deux ?
2. Quel argument supplémentaire garantit qu'une fonction ne s'annule qu'une fois ?
3. Calcule $g'$ sur $\left[0,\frac{\pi}{2}\right]$.

## Étape clé
Distinguer l'existence (théorème des valeurs intermédiaires) de l'unicité (stricte monotonie).

## Corrigé
La ligne **3** est fausse : le théorème des valeurs intermédiaires assure l'existence d'au moins un $\alpha \in \left]0,\frac{\pi}{2}\right[$ tel que $g(\alpha) = 0$ ($\alpha \neq 0$ et $\alpha \neq \frac{\pi}{2}$ car $g$ ne s'annule pas en ces points), mais il ne dit rien sur l'unicité.

Correction. $g$ est dérivable sur $\left[0,\frac{\pi}{2}\right]$ et $g'(x) = -\sin x - 1 \leq -1 < 0$. Donc $g$ est strictement décroissante sur cet intervalle, donc injective : elle s'annule au plus une fois. Avec l'existence donnée par les lignes 1 à 3 (corrigée en « au moins un point »), l'équation $\cos x = x$ a une unique solution dans $\left[0, \frac{\pi}{2}\right]$.

On peut aussi conclure d'un seul coup par le [[theoreme-bijection|théorème de la bijection]] : $g$ continue et strictement décroissante réalise une bijection de $\left[0,\frac{\pi}{2}\right]$ sur $\left[-\frac{\pi}{2}, 1\right]$, qui contient $0$.

## Erreurs fréquentes
- Ne pas voir l'erreur parce que la conclusion est vraie : une conclusion juste peut reposer sur un argument faux.
- Corriger en invoquant la « monotonie » sans préciser qu'elle doit être stricte.
