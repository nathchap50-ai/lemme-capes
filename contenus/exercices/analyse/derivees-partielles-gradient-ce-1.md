---
id: derivees-partielles-gradient-ce-1
type: contre-exemple
titre: "Toutes les dérivées directionnelles nulles, pas différentiable"
notions: [derivees-partielles-gradient, fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 3
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Si $f$ est différentiable en $a$, alors $f$ est continue en $a$ et $D_vf(a) = \langle \nabla f(a), v\rangle$ pour tout $v \neq 0$ : l'application $v \mapsto D_vf(a)$ existe et est linéaire. Montre que ces conditions nécessaires ne suffisent pas.

Donne une fonction $f : \mathbb{R}^2 \to \mathbb{R}$, **continue** en $(0,0)$, telle que $D_vf(0,0)$ existe et vaut $0$ pour tout vecteur $v \neq 0$, mais qui n'est pas différentiable en $(0,0)$. Vérifie toutes les propriétés.

## Indices
1. La fonction $\frac{x^2y}{x^4+y^2}$ de la fiche a des dérivées directionnelles non linéaires et n'est pas continue. Multiplie-la par $x$.
2. Pour la continuité, utilise $x^4 + y^2 \geq 2x^2\lvert y\rvert$.
3. Si $f$ était différentiable en $(0,0)$, que vaudrait sa différentielle ? Teste-la le long de la parabole $y = x^2$.

## Étape clé
Avec $f(x,y) = \frac{x^3y}{x^4+y^2}$, toutes les dérivées directionnelles sont nulles, donc la seule différentielle possible est nulle ; or $f(h, h^2) = \frac h2$ n'est pas un $o(\|(h,h^2)\|)$.

## Corrigé
Soit $f(x,y) = \dfrac{x^3y}{x^4+y^2}$ pour $(x,y) \neq (0,0)$ et $f(0,0) = 0$.

**Continuité en $(0,0)$.** $x^4 + y^2 \geq 2x^2\lvert y\rvert$, donc $\lvert f(x,y)\rvert = \lvert x\rvert\,\dfrac{x^2\lvert y\rvert}{x^4+y^2} \leq \dfrac{\lvert x\rvert}{2} \leq \dfrac12\|(x,y)\|$, qui tend vers $0$.

**Dérivées directionnelles.** Soit $v = (\alpha, \beta) \neq (0,0)$ et $t \neq 0$.

- Si $\beta = 0$ : $f(t\alpha, 0) = 0$, et le taux $\frac{f(tv) - f(0,0)}{t}$ est nul.
- Si $\beta \neq 0$ : $f(t\alpha, t\beta) = \dfrac{t^4\alpha^3\beta}{t^4\alpha^4 + t^2\beta^2} = \dfrac{t^2\alpha^3\beta}{t^2\alpha^4 + \beta^2}$, donc $\dfrac{f(tv)}{t} = \dfrac{t\,\alpha^3\beta}{t^2\alpha^4 + \beta^2} \xrightarrow[t\to0]{} 0$.

Ainsi $D_vf(0,0) = 0$ pour tout $v$ : en particulier $\partial_1 f(0,0) = \partial_2 f(0,0) = 0$, et $v \mapsto D_vf(0,0)$ est linéaire (nulle).

**Non-différentiabilité.** Si $f$ était différentiable en $(0,0)$, sa différentielle serait $(h,k) \mapsto \partial_1 f(0,0)h + \partial_2 f(0,0)k = 0$, et l'on aurait $\dfrac{f(h,k)}{\|(h,k)\|} \to 0$ quand $(h,k) \to (0,0)$. Or, pour $h > 0$,
$$
\frac{f(h, h^2)}{\|(h,h^2)\|} = \frac{h^5/(2h^4)}{h\sqrt{1 + h^2}} = \frac{1}{2\sqrt{1+h^2}} \xrightarrow[h\to0^+]{} \frac12 \neq 0 .
$$
$f$ n'est donc pas différentiable en $(0,0)$.

**Interprétation.** Le graphe de $f$ est « plat » le long de chaque droite issue de l'origine, mais pas le long de la parabole $y = x^2$, où $f$ croît comme $\frac x2$ : la différentiabilité demande un contrôle uniforme dans toutes les directions d'approche, pas seulement le long des droites.

## Erreurs fréquentes
- Conclure à la différentiabilité parce que $D_vf(0,0) = \langle 0, v\rangle$ pour tout $v$ : c'est une condition nécessaire.
- Montrer la non-différentiabilité avec la non-continuité : ici $f$ est continue.
- Tester la différentiabilité le long des droites seulement : le quotient $\frac{f(tv)}{\lvert t\rvert\,\|v\|}$ tend vers $0$ le long de chacune d'elles.
