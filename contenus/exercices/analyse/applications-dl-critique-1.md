---
id: applications-dl-critique-1
type: critique
titre: "Une asymptote qui a perdu son terme constant"
notions: [applications-dl]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [o-un-egal-zero]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève de licence cherche une asymptote en $+\infty$ à la courbe de $f(x) = (x+1)\,e^{1/x}$. Trouve la ligne fautive, puis corrige en précisant la position de la courbe.

## Raisonnement
1. Quand $x \to +\infty$, $\frac1x \to 0$, donc $e^{1/x} = 1 + o(1)$.
2. Donc $f(x) = (x+1)\bigl(1 + o(1)\bigr)$.
3. Donc $f(x) = x + 1 + o(1)$.
4. Ainsi $f(x) - (x + 1) \to 0$.
5. La droite $y = x + 1$ est asymptote à la courbe en $+\infty$.

## Indices
1. Calcule numériquement $f(100) - 101$.
2. Que devient un $o(1)$ quand on le multiplie par $x + 1$, qui tend vers $+\infty$ ?
3. Il faut le DL de $e^t$ à l'ordre $2$ en $t = \frac1x$ pour obtenir le terme en $\frac1x$, et au moins à l'ordre $1$ pour le terme constant.

## Étape clé
$(x+1) \cdot o(1) = o(x)$ : la ligne 2 est juste, mais insuffisante. Multiplier par $x + 1$ fait perdre un ordre, il fallait donc développer un cran plus loin.

## Corrigé
**La ligne 3 est fausse.** Les lignes 1 et 2 sont correctes. Mais en multipliant $o(1)$ par $x + 1 \to +\infty$, on obtient un $o(x)$, qui n'a aucune raison de tendre vers $0$. Écrire $(x+1) \cdot o(1) = o(1)$ revient à traiter $o(1)$ comme un nombre nul. Numériquement, $f(100) = 101\,e^{0{,}01} \approx 102{,}015$, donc $f(100) - 101 \approx 1{,}015$, loin de $0$. Les lignes 4 et 5 héritent de l'erreur.

**Correction.** Avec $t = \frac1x \to 0$ et $e^t = 1 + t + \frac{t^2}{2} + o(t^2)$ :

$$
f(x) = (x + 1)\left(1 + \frac1x + \frac{1}{2x^2} + o\left(\frac{1}{x^2}\right)\right) = x + 1 + \frac12 + \frac1x + \frac{1}{2x} + o\left(\frac1x\right) = x + 2 + \frac{3}{2x} + o\left(\frac1x\right).
$$

(Les termes $\frac{1}{2x^2}$ et $(x+1)\,o\left(\frac1{x^2}\right)$ sont des $o\left(\frac1x\right)$.) Donc $f(x) - (x + 2) \to 0$ : l'asymptote est $y = x + 2$. De plus $f(x) - (x+2) = \frac1x\left(\frac32 + o(1)\right) > 0$ pour $x$ assez grand : la courbe est au-dessus. La valeur numérique $f(100) - 102 \approx 0{,}015 = \frac{3}{200}$ le confirme.

## Erreurs fréquentes
- Accuser la ligne 1 ou la ligne 2 : elles sont vraies, c'est leur usage qui ne l'est pas.
- Corriger seulement à l'ordre $1$ ($e^t = 1 + t + o(t)$) : on obtient bien $y = x + 2$, mais pas la position.
- Oublier le produit $1 \cdot \frac1x$ dans le développement de $(x+1)\,e^{1/x}$ et trouver $\frac{1}{2x}$ au lieu de $\frac{3}{2x}$.
