---
id: points-critiques-deux-variables-calcul-1
type: calcul
titre: "Points critiques de x³ + y³ − 3xy"
notions: [points-critiques-deux-variables]
geste: appliquer
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [gradient-nul-donc-extremum]
reponse: '(0,0)\ \text{col}\ ;\ (1,1)\ \text{minimum local strict},\ f(1,1)=-1'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R}^2 \to \mathbb{R}$ définie par $f(x,y) = x^3 + y^3 - 3xy$.

1. Détermine les points critiques de $f$.
2. Détermine la nature de chacun d'eux.
3. Les extremums locaux trouvés sont-ils globaux ?

## Indices
1. Le système $\nabla f = 0$ s'écrit $y = x^2$ et $x = y^2$.
2. En substituant, tu obtiens $x^4 = x$ ; n'oublie pas la solution $x = 0$.
3. Calcule $r = 6x$, $s = -3$, $t = 6y$ en chacun des points.
4. Pour la question 3, regarde $f(x,0)$ quand $x \to -\infty$.

## Étape clé
La résolution du système non linéaire : diviser par $x$ fait perdre le point $(0,0)$.

## Corrigé
$f$ est polynomiale, donc de classe $C^2$ sur l'ouvert $\mathbb{R}^2$.

**1.** $\partial_1 f(x,y) = 3x^2 - 3y$ et $\partial_2 f(x,y) = 3y^2 - 3x$. Les points critiques vérifient $y = x^2$ et $x = y^2$, donc $x = x^4$, soit $x(x-1)(x^2+x+1) = 0$. Comme $x^2+x+1 > 0$ (discriminant $-3$), $x = 0$ ou $x = 1$, puis $y = x^2$ : les points critiques sont $(0,0)$ et $(1,1)$.

**2.** $r = \frac{\partial^2 f}{\partial x^2} = 6x$, $s = \frac{\partial^2 f}{\partial x\partial y} = -3$, $t = \frac{\partial^2 f}{\partial y^2} = 6y$.
- En $(0,0)$ : $r = t = 0$, $s = -3$, $rt - s^2 = -9 < 0$ : **pas d'extremum** (point col). On le voit aussi directement : $f(x,x) = 2x^3 - 3x^2 = x^2(2x-3) < 0$ pour $x$ petit non nul, et $f(x,0) = x^3 > 0$ pour $x > 0$.
- En $(1,1)$ : $r = t = 6$, $s = -3$, $rt - s^2 = 36 - 9 = 27 > 0$ et $r > 0$ : **minimum local strict**, $f(1,1) = 1 + 1 - 3 = -1$.

**3.** Le minimum n'est pas global : $f(x,0) = x^3 \to -\infty$ quand $x \to -\infty$, donc $f$ prend des valeurs strictement inférieures à $-1$ (par exemple $f(-2,0) = -8$). $f$ n'a pas non plus de maximum global ($f(x,0) \to +\infty$ en $+\infty$).

## Erreurs fréquentes
- Écrire $x^4 = x$ puis $x^3 = 1$ en divisant par $x$ : on perd $(0,0)$.
- Conclure en $(0,0)$ « $r = 0$, donc on ne peut rien dire » : c'est $rt - s^2$ qui décide, et il vaut $-9$.
- Confondre minimum local et minimum global.
