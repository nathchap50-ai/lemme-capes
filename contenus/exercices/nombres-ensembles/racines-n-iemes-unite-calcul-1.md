---
id: racines-n-iemes-unite-calcul-1
type: calcul
titre: "La valeur exacte de cos(2π/5)"
notions: [racines-n-iemes-unite]
geste: appliquer
difficulte: 3
duree: 25
profils: []
confusions: []
reponse: '\cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\omega = e^{2i\pi/5}$. On pose $a = \omega + \omega^4$ et $b = \omega^2 + \omega^3$.

1. Exprime $a$ et $b$ à l'aide de cosinus.
2. Calcule $a + b$ et $ab$.
3. En déduis la valeur exacte de $\cos\frac{2\pi}{5}$.

## Indices
1. $\omega^4 = \bar{\omega}$, car $\omega^5 = 1$ et $|\omega| = 1$.
2. Utilise $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$.
3. Pour $ab$, développe et réduis les exposants modulo $5$.
4. $a$ et $b$ sont les racines d'un trinôme ; il reste à savoir laquelle est positive.

## Étape clé
Remarquer que $a + b = -1$ et $ab = -1$, donc que $a$ et $b$ sont les racines de $X^2 + X - 1$.

## Corrigé
1. Comme $|\omega| = 1$ et $\omega^5 = 1$, $\omega^4 = \omega^{-1} = \bar{\omega}$ et $\omega^3 = \overline{\omega^2}$. Donc $a = 2\cos\frac{2\pi}{5}$ et $b = 2\cos\frac{4\pi}{5}$.
2. La somme des racines cinquièmes de l'unité est nulle, donc $a + b = -1$. Puis
$$
ab = \omega^3 + \omega^4 + \omega^6 + \omega^7 = \omega^3 + \omega^4 + \omega + \omega^2 = -1 .
$$
3. $a$ et $b$ sont les racines de $X^2 - (a + b)X + ab = X^2 + X - 1$, soit $\frac{-1 + \sqrt{5}}{2}$ et $\frac{-1 - \sqrt{5}}{2}$. Comme $0 < \frac{2\pi}{5} < \frac{\pi}{2}$, $a > 0$, donc $a = \frac{\sqrt{5} - 1}{2}$ et
$$
\cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4} .
$$
Au passage, $\cos\frac{4\pi}{5} = -\frac{1 + \sqrt{5}}{4}$.

## Erreurs fréquentes
- Oublier de réduire les exposants modulo $5$ : $\omega^6 = \omega$ et $\omega^7 = \omega^2$.
- Choisir la racine du trinôme sans justifier son signe.
