---
id: points-critiques-deux-variables-critique-1
type: critique
titre: "Un maximum local trouvé trop vite"
notions: [points-critiques-deux-variables]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [hessienne-cas-douteux-tranche]
ligne_fautive: 6
origine: lemme
relecture: a-relire
---

## Énoncé
On étudie les extremums locaux de $f(x,y) = x^4 + y^4 - 2(x-y)^2$ sur $\mathbb{R}^2$. Trouve la ligne fautive du raisonnement suivant, explique l'erreur et étudie correctement le point concerné.

## Raisonnement
1. $f$ est polynomiale, donc de classe $C^2$ sur $\mathbb{R}^2$.
2. $\partial_1 f(x,y) = 4x^3 - 4(x-y)$ et $\partial_2 f(x,y) = 4y^3 + 4(x-y)$.
3. En ajoutant les deux équations de $\nabla f = 0$, on obtient $x^3 + y^3 = 0$, donc $y = -x$, puis $4x^3 - 8x = 0$ : les points critiques sont $(0,0)$, $(\sqrt2,-\sqrt2)$ et $(-\sqrt2,\sqrt2)$.
4. $r = 12x^2 - 4$, $s = 4$, $t = 12y^2 - 4$.
5. En $(\sqrt2,-\sqrt2)$ et $(-\sqrt2,\sqrt2)$ : $r = t = 20$, $s = 4$, $rt - s^2 = 384 > 0$ et $r > 0$, donc minimum local strict, de valeur $-8$.
6. En $(0,0)$ : $r = t = -4$, $s = 4$, $rt - s^2 = 0$ et $r < 0$, donc $f$ admet un maximum local en $(0,0)$.
7. Conclusion : $f$ admet deux minimums locaux et un maximum local.

## Indices
1. Refais les calculs des lignes 2 à 5.
2. Que dit le théorème quand $rt - s^2 = 0$ ?
3. Compare $f(x,x)$ et $f(x,0)$ pour $x$ petit.

## Étape clé
Reconnaître le cas douteux et le traiter par des restrictions bien choisies : la droite $y = x$, où le terme $-2(x-y)^2$ disparaît, et l'axe $y = 0$.

## Corrigé
Les lignes 1 à 5 sont justes. En ligne 3, $x^3 + y^3 = 0$ équivaut à $y^3 = (-x)^3$, donc à $y = -x$ (la fonction cube est injective sur $\mathbb{R}$) ; alors $\partial_1 f = 4x^3 - 8x = 4x(x^2-2)$. En ligne 5, $f(\sqrt2,-\sqrt2) = 4 + 4 - 2(2\sqrt2)^2 = 8 - 16 = -8$.

**La ligne 6 est fausse.** Quand $rt - s^2 = 0$, le théorème ne permet aucune conclusion, quel que soit le signe de $r$.

**Étude directe en $(0,0)$**, où $f(0,0) = 0$ :
- sur la droite $y = x$ : $f(x,x) = 2x^4 > 0$ pour $x \neq 0$ ;
- sur l'axe $y = 0$ : $f(x,0) = x^4 - 2x^2 = x^2(x^2-2) < 0$ pour $0 < |x| < \sqrt2$.

Toute boule centrée en $(0,0)$ contient des points où $f > 0$ et des points où $f < 0$ : **$f$ n'a pas d'extremum en $(0,0)$**.

**Conclusion correcte.** $f$ a deux minimums locaux stricts, en $(\sqrt2,-\sqrt2)$ et $(-\sqrt2,\sqrt2)$, et aucun maximum local. Ces minimums sont même globaux : comme $(x-y)^2 \leq 2(x^2+y^2)$,
$$
f(x,y) \geq x^4 + y^4 - 4x^2 - 4y^2 = (x^2-2)^2 + (y^2-2)^2 - 8 \geq -8.
$$

## Erreurs fréquentes
- Désigner la ligne 3 : la simplification $y = -x$ est correcte sur $\mathbb{R}$.
- Corriger la ligne 6 en « $r < 0$ et $t < 0$, donc maximum » : les signes de $r$ et $t$ ne décident rien quand $rt - s^2 = 0$.
- Conclure « pas d'extremum » avec une seule restriction : il en faut deux, de signes opposés.
