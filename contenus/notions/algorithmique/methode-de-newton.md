---
id: methode-de-newton
titre: "Méthode de Newton"
domaine: algorithmique
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[tangente-approximation-affine]]"]
ouvre_sur: []
voir_aussi: ["[[dichotomie]]", "[[convexite]]", "[[taylor-reste-integral]]", "[[suites-recurrentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f$ dérivable sur un intervalle $I$. La **méthode de Newton** remplace la courbe de $f$ par sa tangente au point d'abscisse $x_n$ et prend pour $x_{n+1}$ l'abscisse du point où cette tangente coupe l'axe des abscisses ([[tangente-approximation-affine]]) :

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$

La suite n'est bien définie que si, à chaque étape, $f'(x_n) \neq 0$ et $x_{n+1} \in I$.

## Énoncé

**Cas convexe.** Soit $a < b$ et $f : [a, b] \to \mathbb{R}$ de classe $C^1$, **convexe**, avec $f' > 0$ sur $[a, b]$, $f(a) < 0 < f(b)$. Alors $f$ s'annule en un unique point $c \in \,]a, b[$ et, pour tout $x_0 \in [c, b]$ (par exemple $x_0 = b$), la suite de Newton est bien définie, décroissante, minorée par $c$, et converge vers $c$.

*Preuve.* L'existence et l'unicité de $c$ viennent du [[theoreme-bijection]]. Si $c \leq x_n \leq b$, alors $f(x_n) \geq 0$ et $f'(x_n) > 0$, donc $x_{n+1} \leq x_n$. La tangente $T$ en $x_n$ est sous la courbe (convexité, [[convexite]]) : $T(c) \leq f(c) = 0 = T(x_{n+1})$, et $T$ est strictement croissante, donc $c \leq x_{n+1}$. La suite est décroissante et minorée, donc converge vers $\ell \in [c, b]$ ; en passant à la limite (continuité de $f$ et $f'$, avec $f'(\ell) > 0$), $\ell = \ell - \frac{f(\ell)}{f'(\ell)}$, d'où $f(\ell) = 0$ et $\ell = c$.

**Vitesse.** Si de plus $f$ est de classe $C^2$, avec $m = \min_{[a,b]} f' > 0$ et $M = \max_{[a,b]} |f''|$, la formule de Taylor ([[taylor-reste-integral]]) donne $|x_{n+1} - c| \leq \frac{M}{2m} |x_n - c|^2$ : la convergence est **quadratique**.

## Exemples et contre-exemples

**Méthode de Héron.** Pour $A > 0$ et $f(x) = x^2 - A$ sur $[\sqrt{A}/2, x_0]$ avec $x_0 > \sqrt{A}$ (les hypothèses du cas convexe sont vérifiées), la relation devient $x_{n+1} = \frac{1}{2}\left(x_n + \frac{A}{x_n}\right)$. Avec $A = 2$ et $x_0 = 2$ : $x_1 = 1{,}5$, $x_2 \approx 1{,}416\,67$, $x_3 \approx 1{,}414\,216$, alors que $\sqrt 2 \approx 1{,}414\,214$. Le lien Héron-Newton est demandé dans l'écrit 2 bac+5 de 2025.

```python
def newton(f, fp, x0, n):
    x = x0
    for k in range(n):
        x = x - f(x) / fp(x)
    return x
```

**Une suite qui cycle.** Pour $f(x) = x^3 - 2x + 2$ et $x_0 = 0$ : $f(0) = 2$, $f'(0) = -2$, donc $x_1 = 1$ ; $f(1) = 1$, $f'(1) = 1$, donc $x_2 = 0$. La suite alterne entre 0 et 1 sans converger, alors que $f$ a une racine réelle (voisine de $-1{,}77$). Les hypothèses de l'énoncé (signe de $f'$, convexité, choix de $x_0$) ne sont pas là pour décorer.

## Erreurs classiques

- Appliquer la formule sans vérifier $f'(x_n) \neq 0$ ni que $x_{n+1}$ reste dans l'intervalle d'étude.
- Démarrer du « mauvais côté » dans le cas convexe ($x_0 < c$) : le premier pas renvoie au-delà de $c$, éventuellement hors de l'intervalle d'étude, et il faut le justifier.
- Annoncer une précision sans majoration de l'erreur ; un arrêt quand $|x_{n+1} - x_n|$ est petit est une heuristique, pas une preuve.

## À l'oral

Leçons 29 (suites $u_{n+1} = f(u_n)$), 32 (nombre dérivé), 39 (résolution approchée d'équations) et 43 (approche historique : Héron d'Alexandrie, Newton, Raphson). Au lycée, la méthode est présentée en première spécialité avec la dérivation, dans des cas favorables.
