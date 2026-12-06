---
id: edo-ordre-2-coefficients-constants-vf-1
type: vrai-faux
titre: "Oscillateur excité à sa pulsation propre"
notions: [edo-ordre-2-coefficients-constants]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [oubli-facteur-x-ordre-2]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Assertion : « toutes les solutions réelles sur $\mathbb{R}$ de $y'' + y = \cos x$ sont bornées ». Vrai ou faux ? Justifie.

## Indices
1. Le second membre $\cos x = \mathrm{Re}(e^{ix})$, et $i$ est racine de $r^2 + 1 = 0$.
2. Cherche une solution particulière de la forme $x(A\cos x + B\sin x)$.
3. Évalue la solution trouvée aux points $x = \frac\pi2 + 2k\pi$.

## Étape clé
Identifier la résonance : la pulsation du second membre est celle des solutions homogènes, la solution particulière contient un facteur $x$.

## Corrigé
L'assertion est **fausse**.

Les solutions de $y'' + y = 0$ sont les $\lambda\cos x + \mu\sin x$. Cherchons $y_p(x) = x(A\cos x + B\sin x)$ :

$$
y_p'(x) = A\cos x + B\sin x + x(-A\sin x + B\cos x),
$$

$$
y_p''(x) = 2(-A\sin x + B\cos x) - x(A\cos x + B\sin x).
$$

Donc $y_p'' + y_p = -2A\sin x + 2B\cos x$, égal à $\cos x$ pour $A = 0$ et $B = \frac12$ : $y_p(x) = \frac x2\sin x$.

Toute solution s'écrit $y(x) = \lambda\cos x + \mu\sin x + \frac x2\sin x$. Pour $x_k = \frac\pi2 + 2k\pi$ ($k \in \mathbb{N}$), $y(x_k) = \mu + \frac{x_k}{2} \to +\infty$. Aucune solution n'est bornée ; en particulier l'assertion est fausse.

**Interprétation.** Un oscillateur sans frottement excité à sa pulsation propre voit son amplitude croître linéairement : c'est la résonance.

## Erreurs fréquentes
- Chercher $A\cos x + B\sin x$ : on obtient $0 = \cos x$, impossible.
- Conclure « vrai » parce que $\cos$ et $\sin$ sont bornées, sans calculer de solution particulière.
- Croire que certaines solutions (bien choisies par $\lambda$ et $\mu$) restent bornées : le terme $\frac x2\sin x$ est commun à toutes les solutions et ne peut pas être compensé par une fonction bornée.
