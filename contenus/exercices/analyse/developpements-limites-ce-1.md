---
id: developpements-limites-ce-1
type: contre-exemple
titre: "Une fonction plate en 0"
notions: [developpements-limites]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve une fonction $f : \mathbb{R} \to \mathbb{R}$ qui, en $0$, admet un développement limité à **tout** ordre $n$, dont **tous** les coefficients sont nuls, et qui pourtant ne s'annule qu'en $0$. Qu'en conclus-tu sur le lien entre une fonction et ses DL en un point ?

## Indices
1. Il faut que $\frac{f(x)}{x^n} \to 0$ pour tout $n$ : $f$ doit tendre vers $0$ plus vite que toute puissance.
2. L'exponentielle l'emporte sur toute puissance : pense à $e^{-y}$ avec $y \to +\infty$.
3. Essaie $f(x) = e^{-1/x^2}$ pour $x \neq 0$, et $f(0) = 0$.

## Étape clé
Le changement de variable $y = \frac{1}{x^2}$ transforme $\frac{e^{-1/x^2}}{|x|^n}$ en $y^{n/2}e^{-y}$, qui tend vers $0$ par croissances comparées.

## Corrigé
Posons $f(x) = e^{-1/x^2}$ pour $x \neq 0$ et $f(0) = 0$. Pour $x \neq 0$, $f(x) > 0$ : $f$ ne s'annule qu'en $0$.

Soit $n \in \mathbb{N}$. Pour $x \neq 0$, en posant $y = \frac{1}{x^2} > 0$, on a $|x|^n = y^{-n/2}$ et

$$
\frac{|f(x)|}{|x|^n} = y^{n/2}e^{-y}.
$$

Quand $x \to 0$, $y \to +\infty$, et $y^{n/2}e^{-y} \to 0$ par croissances comparées. Donc $f(x) = o(x^n)$ quand $x \to 0$, c'est-à-dire

$$
f(x) = 0 + 0 \cdot x + \dots + 0 \cdot x^n + o(x^n).
$$

$f$ admet en $0$ un DL à tout ordre, à coefficients tous nuls, comme la fonction nulle.

**Conclusion.** La suite des DL d'une fonction en un point ne la détermine pas, même au voisinage de ce point. En particulier, $f$ n'est égale à la somme d'aucune série entière au voisinage de $0$ : cette somme serait nulle, alors que $f(x) > 0$ pour $x \neq 0$. (On peut montrer de plus que $f$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ avec $f^{(k)}(0) = 0$ pour tout $k$.)

## Erreurs fréquentes
- Proposer $f(x) = x^{100}$ : elle a un DL nul jusqu'à l'ordre $99$, pas à tout ordre.
- Proposer une fonction nulle sur un voisinage de $0$ : elle est plate, mais ne répond pas à la contrainte « ne s'annule qu'en $0$ ».
- Écrire « $e^{-1/x^2} \to 0$ donc c'est un $o(x^n)$ » : il faut comparer à $x^n$, pas seulement constater la limite nulle.
