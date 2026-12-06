---
id: applications-dl-critique-1
type: critique
titre: "Une asymptote qui a perdu son terme constant"
notions: [applications-dl]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [o-un-egal-zero]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève de licence cherche une asymptote en $+\infty$ à la courbe de $f(x) = \sqrt{x^2 + x + 1}$. Trouve la ligne fautive, puis corrige.

## Raisonnement
1. Pour $x > 0$, $f(x) = x\sqrt{1 + u}$ avec $u = \frac1x + \frac1{x^2}$, et $u \to 0$ quand $x \to +\infty$.
2. Comme $u \to 0$, $\sqrt{1 + u} = 1 + o(1)$.
3. Donc $f(x) = x\bigl(1 + o(1)\bigr) = x + o(1)$.
4. Ainsi $f(x) - x \to 0$.
5. La droite $y = x$ est asymptote à la courbe en $+\infty$.

## Indices
1. Calcule numériquement $f(100) - 100$.
2. Que devient un $o(1)$ quand on le multiplie par $x$, qui tend vers $+\infty$ ?
3. Il faut le DL de $\sqrt{1+u}$ à l'ordre $2$ pour obtenir le terme en $\frac1x$, et au moins à l'ordre $1$ pour le terme constant.

## Étape clé
$x \cdot o(1) = o(x)$ : la ligne 2 est juste, mais insuffisante. Multiplier par $x$ fait perdre un ordre, il fallait donc développer un cran plus loin.

## Corrigé
**La ligne 3 est fausse.** La ligne 2 est correcte : $\sqrt{1+u} - 1 \to 0$. Mais en multipliant par $x \to +\infty$, on obtient $x \cdot o(1) = o(x)$, qui n'a aucune raison de tendre vers $0$. Écrire $x \cdot o(1) = o(1)$ revient à traiter $o(1)$ comme un nombre nul. Numériquement, $f(100) = \sqrt{10101} \approx 100{,}504$, donc $f(100) - 100 \approx 0{,}504$, loin de $0$.

**Correction.** $u \to 0$ et $u^2 = \frac{1}{x^2} + o\left(\frac1{x^2}\right)$. Avec $\sqrt{1+u} = 1 + \frac u2 - \frac{u^2}{8} + o(u^2)$ :

$$
\sqrt{1+u} = 1 + \frac{1}{2x} + \frac{1}{2x^2} - \frac{1}{8x^2} + o\left(\frac1{x^2}\right) = 1 + \frac{1}{2x} + \frac{3}{8x^2} + o\left(\frac1{x^2}\right).
$$

En multipliant par $x$ : $f(x) = x + \frac12 + \frac{3}{8x} + o\left(\frac1x\right)$. Donc $f(x) - \left(x + \frac12\right) \to 0$ : l'asymptote est $y = x + \dfrac12$, et la courbe est au-dessus pour $x$ assez grand (terme $\frac{3}{8x} > 0$). La valeur numérique $0{,}504 \approx \frac12 + \frac{3}{800}$ le confirme.

## Erreurs fréquentes
- Accuser la ligne 2 : elle est vraie, c'est son usage qui ne l'est pas.
- Corriger seulement à l'ordre $1$ ($\sqrt{1+u} = 1 + \frac u2 + o(u)$) : on obtient bien $y = x + \frac12$, mais pas la position.
