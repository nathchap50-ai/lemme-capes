---
id: exponentielle-complexe-calcul-1
type: calcul
titre: "Résoudre exp(z) = 1 + i"
notions: [exponentielle-complexe]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [egalite-exp-sans-modulo]
reponse: 'z = \frac{\ln 2}{2} + i\left(\frac{\pi}{4} + 2k\pi\right),\ k \in \mathbb{Z}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine l'ensemble des complexes $z$ tels que $e^z = 1 + i$.

## Indices
1. Écris $z = x + iy$ avec $x$, $y$ réels, et $1 + i$ sous forme exponentielle.
2. $e^{x}e^{iy} = \sqrt{2}\,e^{i\pi/4}$ : identifie modules puis arguments.
3. Les arguments ne sont égaux que modulo $2\pi$.

## Étape clé
Identifier séparément le module ($e^x = \sqrt{2}$) et l'argument ($y \equiv \frac{\pi}{4} \pmod{2\pi}$).

## Corrigé
Écrivons $z = x + iy$ avec $(x, y) \in \mathbb{R}^2$ et $1 + i = \sqrt{2}\,e^{i\pi/4}$. L'équation s'écrit $e^x e^{iy} = \sqrt{2}\,e^{i\pi/4}$, avec $e^x > 0$ et $\sqrt{2} > 0$.

En prenant les modules : $e^x = \sqrt{2}$, donc $x = \ln\sqrt{2} = \frac{\ln 2}{2}$. Il reste $e^{iy} = e^{i\pi/4}$, ce qui équivaut à $y \equiv \frac{\pi}{4} \pmod{2\pi}$.

L'ensemble des solutions est
$$
\left\{ \frac{\ln 2}{2} + i\left(\frac{\pi}{4} + 2k\pi\right) \;\middle|\; k \in \mathbb{Z} \right\}.
$$
Il y a une infinité de solutions : l'exponentielle complexe n'est pas injective.

## Erreurs fréquentes
- Donner une seule solution, en oubliant le $2k\pi$.
- Écrire $z = \ln(1 + i)$ : le logarithme n'est défini que sur $]0, +\infty[$ dans les programmes.
- Prendre $x = \ln 2$ au lieu de $\ln\sqrt{2}$.
