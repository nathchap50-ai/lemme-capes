---
id: fonctions-deux-variables-critique-1
type: critique
titre: "Une inégalité appliquée à contresens"
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [limite-le-long-des-droites]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $f(x,y) = \dfrac{xy^2}{x^2 + y^4}$ pour $(x,y) \neq (0,0)$ et $f(0,0) = 0$. Un candidat rédige la preuve ci-dessous de la continuité de $f$ en $(0,0)$. Trouve la ligne fautive, explique l'erreur et donne la conclusion correcte.

## Raisonnement
1. $f$ est continue sur $\mathbb{R}^2 \setminus \{(0,0)\}$ comme quotient de fonctions polynomiales dont le dénominateur ne s'y annule pas.
2. Pour tous réels $u$ et $v$, $\lvert uv\rvert \leq \frac12(u^2 + v^2)$.
3. Pour $(x,y) \neq (0,0)$, on écrit $\lvert f(x,y)\rvert = \lvert y\rvert \cdot \dfrac{\lvert xy\rvert}{x^2 + y^4}$.
4. Par la ligne 2, $\lvert xy\rvert \leq \frac12(x^2 + y^2) \leq \frac12(x^2 + y^4)$, donc $\dfrac{\lvert xy\rvert}{x^2 + y^4} \leq \dfrac12$.
5. Ainsi $\lvert f(x,y)\rvert \leq \dfrac{\lvert y\rvert}{2} \leq \dfrac12\|(x,y)\|$, qui tend vers $0$ : $f$ est continue en $(0,0)$.

## Indices
1. Compare $y^2$ et $y^4$ quand $\lvert y\rvert < 1$.
2. Calcule $f$ le long des droites $y = mx$, puis le long de la courbe $x = y^2$.

## Étape clé
Près de l'origine, $y^4 \leq y^2$ : la ligne 4 inverse l'inégalité au moment précis où l'on étudie $(x,y)$ petit. Le long de $x = y^2$, $f$ vaut $\frac12$.

## Corrigé
Les lignes 1 à 3 sont justes, ainsi que la première inégalité de la ligne 4.

**La ligne 4 est fausse.** L'inégalité $x^2 + y^2 \leq x^2 + y^4$ équivaut à $y^2 \leq y^4$, c'est-à-dire $y = 0$ ou $\lvert y\rvert \geq 1$. Au voisinage de $(0,0)$, c'est l'inégalité contraire qui est vraie. Et le quotient $\frac{\lvert xy\rvert}{x^2 + y^4}$ n'est pas borné : en $(y^2, y)$, il vaut $\frac{\lvert y\rvert^3}{2y^4} = \frac{1}{2\lvert y\rvert}$.

**Conclusion correcte : $f$ n'est pas continue en $(0,0)$.** Pour $y \neq 0$, $f(y^2, y) = \dfrac{y^4}{2y^4} = \dfrac12$. La suite $\left(\frac{1}{n^2}, \frac1n\right)$ tend vers $(0,0)$ et ses images valent $\frac12 \neq f(0,0)$.

La conclusion du candidat semblait plausible : le long de toute droite $y = mx$, $f(x, mx) = \dfrac{m^2x}{1 + m^4x^2} \to 0$, et $f(0,y) = 0$. Mais la ligne 2, appliquée correctement avec $u = x$ et $v = y^2$, donne seulement $\lvert f\rvert \leq \frac12$ : $f$ est bornée, sans limite en $(0,0)$.

## Erreurs fréquentes
- Accuser la ligne 2 : c'est l'inégalité $(\lvert u\rvert - \lvert v\rvert)^2 \geq 0$, toujours vraie.
- Accuser la ligne 5 : elle découle correctement de la ligne 4.
- Conclure à la continuité parce que $f$ tend vers $0$ le long de toutes les droites.
