---
notions: [tangente-approximation-affine]
origine: lemme
relecture: a-relire
---

## Équation de la tangente à $\mathcal{C}_f$ au point d'abscisse $a$ {#equation}
$y = f'(a)(x - a) + f(a)$, si $f$ est dérivable en $a$.

## Qu'est-ce que l'approximation affine de $f$ en $a$ ? {#approximation}
$f(a+h) = f(a) + f'(a)h + h\,\varepsilon(h)$ avec $\varepsilon(h) \to 0$ : l'erreur commise en remplaçant $f$ par sa tangente est négligeable devant $h$.

## En quel sens la tangente est-elle la meilleure approximation affine ? {#meilleure}
Pour toute fonction affine $g$ avec $g(a) = f(a)$ et de pente $k \neq f'(a)$, on a $|f - t| \leq |f - g|$ au voisinage de $a$ ; et $t$ est la seule fonction affine avec $\frac{f(x) - t(x)}{x - a} \to 0$ quand $x \to a$.

## Approximations affines usuelles en $0$ {#usuelles}
$e^h \approx 1 + h$, $\ln(1+h) \approx h$, $\sin h \approx h$, $(1+h)^\alpha \approx 1 + \alpha h$, $\sqrt{1+h} \approx 1 + \frac{h}{2}$.

## Une tangente peut-elle traverser la courbe ? {#traverse}
Oui : la tangente en $0$ à $y = x^3$ est l'axe des abscisses, et la courbe passe de dessous à dessus.

## Une tangente peut-elle recouper la courbe ? {#recoupe}
Oui : la tangente en $1$ à $y = x^3$, $y = 3x - 2$, recoupe la courbe en $x = -2$, car $x^3 - 3x + 2 = (x-1)^2(x+2)$.

## Tangente verticale {#verticale}
Si $f$ est continue en $a$ et si le taux d'accroissement tend vers $\pm\infty$ : tangente d'équation $x = a$ (exemple : $\sqrt{\cdot}$ en $0$). $f$ n'est pas dérivable en $a$.

## Position d'une courbe convexe par rapport à ses tangentes {#convexe}
Au-dessus. D'où $e^x \geq 1 + x$ pour tout réel $x$ et $\ln x \leq x - 1$ pour tout $x > 0$.
