---
id: derivee-reciproque-calcul-1
type: calcul
titre: "Dérivée de la réciproque de x³ + x"
notions: [derivee-reciproque]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [reciproque-derivee-mauvais-point]
reponse: '\frac{1}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = x^3 + x$.

1. Montre que $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ et que $f^{-1}$ est dérivable sur $\mathbb{R}$.
2. Calcule $(f^{-1})'(2)$ et $(f^{-1})'(0)$.
3. Donne l'équation de la tangente à la courbe de $f^{-1}$ au point d'abscisse $2$.

La réponse attendue est $(f^{-1})'(2)$.

## Indices
1. Signe de $f'$, limites en $\pm\infty$, puis théorème de la bijection.
2. Pour la dérivabilité de $f^{-1}$, vérifie que $f'$ ne s'annule pas.
3. Trouve un antécédent évident de $2$ et de $0$.

## Étape clé
Évaluer $f'$ en $f^{-1}(2) = 1$, et non en $2$.

## Corrigé
**1.** $f$ est dérivable sur $\mathbb{R}$, $f'(x) = 3x^2 + 1 \geq 1 > 0$ : $f$ est continue et strictement croissante sur l'intervalle $\mathbb{R}$, avec $\lim_{-\infty} f = -\infty$ et $\lim_{+\infty} f = +\infty$. Par le théorème de la bijection, $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Comme $f'$ ne s'annule pas, $f^{-1}$ est dérivable sur $\mathbb{R}$ et $(f^{-1})' = \frac{1}{f' \circ f^{-1}}$.

**2.** $f(1) = 2$, donc $f^{-1}(2) = 1$ et $(f^{-1})'(2) = \frac{1}{f'(1)} = \frac{1}{4}$.
$f(0) = 0$, donc $f^{-1}(0) = 0$ et $(f^{-1})'(0) = \frac{1}{f'(0)} = 1$.

**3.** La tangente à la courbe de $f^{-1}$ au point $(2, f^{-1}(2)) = (2, 1)$ a pour équation $y = \frac14(x - 2) + 1$, soit $y = \frac{x}{4} + \frac12$. C'est la symétrique, par rapport à la droite $y = x$, de la tangente à la courbe de $f$ en $(1, 2)$, d'équation $y = 4x - 2$.

## Erreurs fréquentes
- Calculer $\frac{1}{f'(2)} = \frac{1}{13}$.
- Chercher une expression de $f^{-1}$ (formule de Cardan) : inutile ici.
- Oublier de justifier la dérivabilité de $f^{-1}$ avant d'appliquer la formule.
