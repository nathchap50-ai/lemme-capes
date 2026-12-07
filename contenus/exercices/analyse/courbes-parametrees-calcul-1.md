---
id: courbes-parametrees-calcul-1
type: calcul
titre: "Asymptote oblique d'une courbe paramétrée"
notions: [courbes-parametrees]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'y = x - 1'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère l'arc $f : t \mapsto \left(\dfrac{t^2}{t-1},\ \dfrac{t}{t-1}\right)$, défini pour $t \neq 1$.

1. Étudie la branche infinie quand $t \to 1$ et donne l'équation de l'asymptote.
2. Étudie aussi la branche obtenue quand $t \to +\infty$.
3. Précise la position de la courbe par rapport à l'asymptote de la question 1, pour $t$ voisin de $1$.

## Indices
1. Quand $t \to 1$, les deux coordonnées tendent vers l'infini : calcule la limite de $\frac{y(t)}{x(t)}$.
2. Avec $m = \lim \frac yx$, calcule $y(t) - m\,x(t)$ et simplifie.
3. Pour la position, étudie le signe de $y(t) - (x(t) - 1)$.

## Étape clé
La simplification $y(t) - x(t) = \frac{t - t^2}{t - 1} = -t$ : c'est elle qui fournit l'ordonnée à l'origine de l'asymptote.

## Corrigé
**1.** Quand $t \to 1^+$, $x(t) \to +\infty$ et $y(t) \to +\infty$ ; quand $t \to 1^-$, $x(t) \to -\infty$ et $y(t) \to -\infty$ (numérateurs $\to 1$, dénominateur $\to 0$ avec le signe de $t - 1$).

Pour $t \neq 0, 1$ : $\frac{y(t)}{x(t)} = \frac{t}{t^2} = \frac1t \to 1$ quand $t \to 1$. Puis
$$
y(t) - x(t) = \frac{t - t^2}{t - 1} = \frac{-t(t-1)}{t-1} = -t \xrightarrow[t \to 1]{} -1 .
$$
La droite d'équation $y = x - 1$ est asymptote à la courbe quand $t \to 1$ (des deux côtés).

**2.** Quand $t \to +\infty$ : $x(t) = \frac{t^2}{t-1} = t + 1 + \frac{1}{t-1} \to +\infty$ et $y(t) = \frac{t}{t-1} \to 1$. La droite $y = 1$ est asymptote horizontale. (De même quand $t \to -\infty$, avec $x(t) \to -\infty$.)

**3.** $y(t) - (x(t) - 1) = -t + 1 = -(t - 1)$. Pour $t$ proche de $1$ avec $t > 1$, c'est négatif : la courbe est sous l'asymptote (branche qui part vers $+\infty$) ; pour $t < 1$, c'est positif : la courbe est au-dessus (branche qui part vers $-\infty$).

## Erreurs fréquentes
- S'arrêter à $\frac yx \to 1$ et conclure à l'asymptote $y = x$.
- Confondre la limite quand $t \to 1$ avec une limite quand $x \to 1$.
- Oublier les deux côtés $t \to 1^-$ et $t \to 1^+$, qui donnent deux branches différentes portées par la même asymptote.
