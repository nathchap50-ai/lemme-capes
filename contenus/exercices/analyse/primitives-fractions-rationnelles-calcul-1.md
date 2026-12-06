---
id: primitives-fractions-rationnelles-calcul-1
type: calcul
titre: "Un pôle réel et un trinôme irréductible"
notions: [primitives-fractions-rationnelles]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [primitive-sans-derivee-interieure]
reponse: '\frac{\pi}{8}-\frac{\ln 2}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $I = \displaystyle\int_0^1 \frac{x}{(x+1)(x^2+1)}\,\mathrm{d}x$.

## Indices
1. Justifie d'abord l'existence de $I$, puis cherche la forme de la décomposition en éléments simples dans $\mathbb{R}(X)$.
2. La forme est $\frac{a}{x+1} + \frac{bx+c}{x^2+1}$. Multiplie par $x+1$ et évalue en $-1$ pour obtenir $a$.
3. Pour $b$ et $c$, identifie les coefficients de $x^2$ et le terme constant après réduction au même dénominateur.
4. Sépare $\frac{x+1}{x^2+1}$ en $\frac{x}{x^2+1} + \frac{1}{x^2+1}$.

## Étape clé
Le terme $\frac{bx+c}{x^2+1}$ : il faut le couper en une partie $\frac{u'}{u}$ (logarithme) et une partie en $\arctan$, au lieu d'écrire directement un logarithme.

## Corrigé
**Existence.** Les pôles de $f : x \mapsto \frac{x}{(x+1)(x^2+1)}$ sont $-1$ (et $\pm i$, non réels) ; $f$ est continue sur $[0,1]$, donc $I$ existe.

**Décomposition.** Comme $\deg x = 1 < 3$, il n'y a pas de partie entière et il existe des réels $a, b, c$ tels que

$$
\frac{x}{(x+1)(x^2+1)} = \frac{a}{x+1} + \frac{bx+c}{x^2+1}.
$$

En multipliant par $x+1$ et en faisant $x = -1$ : $a = \frac{-1}{(-1)^2+1} = -\frac12$. En réduisant au même dénominateur, $x = a(x^2+1) + (bx+c)(x+1)$ pour tout $x$. Coefficient de $x^2$ : $a + b = 0$, donc $b = \frac12$. Terme constant : $a + c = 0$, donc $c = \frac12$. Vérification sur le coefficient de $x$ : $b + c = 1$, ce qui est bien le cas. Ainsi

$$
f(x) = -\frac{1}{2(x+1)} + \frac12\cdot\frac{x}{x^2+1} + \frac12\cdot\frac{1}{x^2+1}.
$$

**Primitive.** Sur $[0,1]$, $x + 1 > 0$ et $x^2 + 1 > 0$. Une primitive de $f$ est

$$
G(x) = -\frac12\ln(x+1) + \frac14\ln(x^2+1) + \frac12\arctan x .
$$

**Valeur.**

$$
I = G(1) - G(0) = -\frac12\ln 2 + \frac14\ln 2 + \frac12\cdot\frac\pi4 = \frac\pi8 - \frac{\ln 2}{4} \approx 0{,}219 .
$$

Contrôle de vraisemblance : $f$ est positive sur $[0,1]$, et $\frac\pi8 - \frac{\ln2}{4} \approx 0{,}393 - 0{,}173 > 0$.

## Erreurs fréquentes
- Chercher $\frac{a}{x+1} + \frac{c}{x^2+1}$ : sans le terme $bx$, le système n'a pas de solution.
- Primitiver $\frac{x+1}{x^2+1}$ en $\ln(x^2+1)$ : la dérivée du dénominateur est $2x$, pas $x+1$.
- Oublier le facteur $\frac12$ dans $\frac12\ln(x^2+1)$ comme primitive de $\frac{x}{x^2+1}$.
