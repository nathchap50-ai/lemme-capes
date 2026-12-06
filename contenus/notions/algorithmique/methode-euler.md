---
id: methode-euler
titre: "Méthode d'Euler"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[edo-lineaire-ordre-1]]", "[[tangente-approximation-affine]]"]
ouvre_sur: []
voir_aussi: ["[[fonction-exponentielle]]", "[[listes-python]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

On cherche une valeur approchée de la solution du problème $y' = F(t, y)$, $y(t_0) = y_0$, sur un intervalle $[t_0, t_0 + nh]$, où $h > 0$ est le **pas**. La **méthode d'Euler** construit les points $(t_k, y_k)$ par

$$
t_{k+1} = t_k + h, \qquad y_{k+1} = y_k + h\,F(t_k, y_k).
$$

L'idée est l'approximation affine $y(t + h) \approx y(t) + h\,y'(t)$ ([[tangente-approximation-affine]]) : on avance sur la tangente pendant un pas, puis on recommence depuis le point obtenu. On obtient une ligne brisée qui approche la courbe de la solution ; sous des hypothèses de régularité (par exemple $F$ de classe $C^1$, sur un intervalle où la solution existe), l'erreur commise à l'instant final est, pour $h$ assez petit, majorée par une constante fois $h$ (méthode d'ordre 1).

En première spécialité, la méthode sert à **construire** la fonction exponentielle, solution de $y' = y$, $y(0) = 1$ ; en terminale, elle accompagne les équations différentielles $y' = ay + b$ ([[edo-lineaire-ordre-1]]).

## Exemples et contre-exemples

**Exponentielle.** Pour $y' = y$, $y(0) = 1$ et le pas $h = \frac{1}{n}$, on obtient $y_{k+1} = (1 + h)\,y_k$, donc $y_k = (1+h)^k$ (suite géométrique) et la valeur approchée de $e = \exp(1)$ est $\left(1 + \frac{1}{n}\right)^n$. Pour $n = 10$ : $1{,}1^{10} \approx 2{,}594$, contre $e \approx 2{,}718$. Comme $1 + h \leq e^h$, on a toujours $(1+h)^n \leq e^{nh}$ : ici la méthode sous-estime. On montre que $\left(1 + \frac1n\right)^n \to e$ en écrivant $n \ln\left(1 + \frac1n\right) \to 1$.

```python
def euler(F, t0, y0, h, n):
    t = t0
    y = y0
    T = [t]
    Y = [y]
    for k in range(n):
        y = y + h * F(t, y)
        t = t + h
        T.append(t)
        Y.append(y)
    return T, Y
```

Avec `F(t, y) = y`, `euler(F, 0, 1, 0.1, 10)` renvoie en dernière position de `Y` la valeur $1{,}1^{10}$. L'ordre des deux mises à jour compte : `y` doit être calculé avec l'ancienne valeur de `t`.

## Erreurs classiques

- Confondre le pas $h$ et le nombre de pas $n$ (on atteint l'abscisse $t_0 + nh$).
- Utiliser $F(t_{k+1}, \cdot)$ au lieu de $F(t_k, y_k)$, ou mettre à jour $t$ avant $y$ dans le programme.
- Présenter les $y_k$ comme les valeurs exactes de la solution ; ce sont des approximations, dont l'erreur diminue avec le pas.
- Oublier que la méthode suppose l'existence et l'unicité de la solution, admises au lycée.

## À l'oral

Leçons 33 (fonctions exponentielles), 36 (primitives, équations différentielles), 40 (modèles d'évolution) et 41 (algorithmes). La construction de l'exponentielle par la méthode d'Euler est un fil conducteur possible pour la leçon 33, à condition de dire ce qui est démontré et ce qui est admis.
