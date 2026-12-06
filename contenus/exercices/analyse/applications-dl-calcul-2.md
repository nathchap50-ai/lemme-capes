---
id: applications-dl-calcul-2
type: calcul
titre: "Asymptote oblique et position"
notions: [applications-dl]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [o-un-egal-zero]
reponse: 'y = x - \frac{1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x) = x^2 \ln\left(1 + \dfrac1x\right)$.

1. Détermine l'ensemble de définition de $f$.
2. Montre que la courbe de $f$ admet une même asymptote oblique en $+\infty$ et en $-\infty$, donne son équation et précise la position de la courbe dans chaque cas.

## Indices
1. Il faut $1 + \frac1x > 0$.
2. Pose $t = \frac1x$, qui tend vers $0$ en $\pm\infty$, et écris $f(x) = \frac{\ln(1+t)}{t^2}$.
3. Pour obtenir un terme en $\frac1x$ après multiplication par $x^2$, il faut le DL de $\ln(1+t)$ à l'ordre $3$.

## Étape clé
Développer $\ln(1+t)$ à l'ordre $3$ : la multiplication par $x^2 = \frac{1}{t^2}$ fait perdre deux ordres, et le terme en $t^3$ donne la position.

## Corrigé
**1.** $1 + \frac1x = \frac{x+1}{x} > 0$ si et seulement si $x > 0$ ou $x < -1$. Donc $f$ est définie sur $]-\infty, -1[ \,\cup\, ]0, +\infty[$, ensemble non borné des deux côtés.

**2.** Posons $t = \frac1x$ ; quand $x \to \pm\infty$, $t \to 0$ (avec $t \neq 0$). Par le DL usuel à l'ordre $3$, $\ln(1+t) = t - \frac{t^2}{2} + \frac{t^3}{3} + o(t^3)$, donc

$$
f(x) = \frac{1}{t^2}\left(t - \frac{t^2}{2} + \frac{t^3}{3} + o(t^3)\right) = \frac1t - \frac12 + \frac t3 + o(t) = x - \frac12 + \frac{1}{3x} + o\left(\frac1x\right).
$$

Ainsi $f(x) - \left(x - \frac12\right) = \frac{1}{3x} + o\left(\frac1x\right) \to 0$ en $\pm\infty$ : la droite $y = x - \dfrac12$ est asymptote en $+\infty$ et en $-\infty$.

**Position.** $f(x) - \left(x - \frac12\right) = \frac1x\left(\frac13 + \varepsilon(x)\right)$ avec $\varepsilon(x) \to 0$, donc cette différence a le signe de $\frac1x$ pour $|x|$ assez grand : la courbe est **au-dessus** de l'asymptote au voisinage de $+\infty$, **au-dessous** au voisinage de $-\infty$.

## Erreurs fréquentes
- S'arrêter à l'ordre $2$ : on trouve $f(x) = x - \frac12 + o(1)$, qui donne l'asymptote mais pas la position.
- Oublier que $x^2 \cdot o(t^3) = o(t)$ et non $o(t^3)$.
- Oublier l'étude en $-\infty$, ou y reprendre la position trouvée en $+\infty$.
