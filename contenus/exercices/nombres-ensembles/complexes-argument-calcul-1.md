---
id: complexes-argument-calcul-1
type: calcul
titre: "Valeur exacte de cos(7π/12) par un quotient"
notions: [complexes-argument]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\cos\frac{7\pi}{12} = \frac{\sqrt{2} - \sqrt{6}}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $z = \dfrac{1 + i\sqrt{3}}{1 - i}$.

1. Détermine le module et un argument de $z$.
2. Écris $z$ sous forme algébrique.
3. Déduis-en la valeur exacte de $\cos\frac{7\pi}{12}$.

## Indices
1. Écris le numérateur et le dénominateur sous forme trigonométrique.
2. Pour la forme algébrique, multiplie numérateur et dénominateur par le conjugué du dénominateur.
3. Identifie les parties réelles des deux écritures de $z$.

## Étape clé
Identifier $\mathrm{Re}(z)$ calculée de deux façons : $|z|\cos(\arg z)$ d'une part, le calcul algébrique d'autre part.

## Corrigé
**1.** $1 + i\sqrt{3} = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$ et $1 - i = \sqrt{2}\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$. Donc
$$
|z| = \frac{2}{\sqrt{2}} = \sqrt{2}, \qquad \arg z \equiv \frac{\pi}{3} - \left(-\frac{\pi}{4}\right) = \frac{7\pi}{12} \pmod{2\pi}.
$$

**2.**
$$
z = \frac{(1 + i\sqrt{3})(1 + i)}{(1 - i)(1 + i)} = \frac{1 + i + i\sqrt{3} - \sqrt{3}}{2} = \frac{1 - \sqrt{3}}{2} + i\,\frac{1 + \sqrt{3}}{2}.
$$

**3.** D'après 1, $\mathrm{Re}(z) = \sqrt{2}\cos\frac{7\pi}{12}$. En identifiant avec 2 :
$$
\cos\frac{7\pi}{12} = \frac{1 - \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} - \sqrt{6}}{4}.
$$
**Contrôle** : $\frac{7\pi}{12} \in \left]\frac{\pi}{2}, \pi\right[$, donc son cosinus est négatif, et $\frac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259 < 0$. De même, $\sin\frac{7\pi}{12} = \frac{\sqrt{2} + \sqrt{6}}{4}$.

## Erreurs fréquentes
- Prendre $\frac{\pi}{4}$ comme argument de $1 - i$, ce qui donne $\frac{\pi}{12}$ au lieu de $\frac{7\pi}{12}$.
- Multiplier les modules au lieu de les diviser.
- Oublier de rationaliser, ou se tromper de signe en développant $i\sqrt{3} \times i = -\sqrt{3}$.
