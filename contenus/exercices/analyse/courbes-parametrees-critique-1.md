---
id: courbes-parametrees-critique-1
type: critique
titre: "Un rebroussement qui n'en est pas un"
notions: [courbes-parametrees]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat étudie l'arc $f : t \mapsto (t^3, t^5)$, $t \in \mathbb{R}$, au voisinage de $t = 0$. Repère la ligne fausse, puis donne la nature exacte du point $O$.

## Raisonnement
1. On a $f'(t) = (3t^2, 5t^4)$, donc $f'(0) = (0, 0)$.
2. Le point $O = M(0)$ est donc un point stationnaire.
3. En un point stationnaire, la courbe présente un rebroussement.
4. Donc la courbe a un point de rebroussement en $O$.

## Indices
1. Calcule les dérivées successives de $f$ en $0$ jusqu'à trouver $p$ et $q$.
2. Pour $t < 0$ et $t > 0$, dans quels quadrants se trouve $M(t)$ ?
3. Remarque que $y = x^{5/3}$ quand on pose $x = t^3$.

## Étape clé
Un point stationnaire peut être ordinaire, d'inflexion ou de rebroussement : seule l'étude des parités de $p$ et $q$ (ou une étude directe) permet de trancher.

## Corrigé
**La ligne 3 est fausse.** Être stationnaire ne détermine pas la nature du point.

**Nature exacte.** Les dérivées successives en $0$ sont $f'(0) = f''(0) = \vec 0$, $f'''(0) = (6, 0)$, donc $p = 3$ ; $f^{(4)}(0) = (0, 0)$ est colinéaire à $f'''(0)$, et $f^{(5)}(0) = (0, 120)$ ne l'est pas, donc $q = 5$. Comme $p$ et $q$ sont impairs, $O$ est un **point d'inflexion**, de tangente l'axe des abscisses (dirigée par $f'''(0)$).

**Vérification directe.** Pour $t > 0$, $M(t)$ est dans le quadrant $x > 0$, $y > 0$ ; pour $t < 0$, dans le quadrant $x < 0$, $y < 0$. La courbe passe donc d'un côté à l'autre de l'axe des abscisses en continuant dans le même sens ($x = t^3$ est croissante) : elle traverse sa tangente sans rebrousser chemin. D'ailleurs, en posant $x = t^3$, le support est la courbe de la fonction $x \mapsto \sqrt[3]{x}^{\,5}$, qui est dérivable en $0$ de dérivée nulle, et qui change de concavité en $0$.

## Erreurs fréquentes
- Croire qu'un point stationnaire est forcément « anguleux » ou un rebroussement.
- Oublier qu'un vecteur nul est colinéaire à tout vecteur, et prendre $q = 4$.
- Confondre la régularité du **paramétrage** et celle du **support** : ici le support est la courbe d'une fonction dérivable, alors que le paramétrage est stationnaire en $0$.
