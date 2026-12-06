---
id: convexite-demo-1
type: demonstration
titre: "Dérivée croissante, tangentes et convexité"
notions: [convexite]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle et $f : I \to \mathbb{R}$ dérivable sur $I$, avec $f'$ croissante sur $I$.

1. Montre que pour tous $a, x \in I$, $f(x) \geq f(a) + f'(a)(x - a)$.
2. Déduis-en que $f$ est convexe sur $I$.
3. Application : montre que $\ln x \leq x - 1$ pour tout $x > 0$, avec égalité seulement pour $x = 1$.

## Indices
1. Pour la question 1, étudie le signe de la dérivée de $g(x) = f(x) - f(a) - f'(a)(x-a)$.
2. Pour la question 2, pose $m = tx + (1-t)y$ et écris l'inégalité de la question 1 en $a = m$, aux points $x$ et $y$.
3. Pour la question 3, applique ce qui précède à $-\ln$ sur $]0, +\infty[$.

## Étape clé
Dans la question 2, combiner les deux inégalités avec les poids $t$ et $1-t$ : les termes en $f'(m)$ disparaissent car $t(x - m) + (1-t)(y - m) = 0$.

## Corrigé
**1.** Soit $a \in I$ et $g(x) = f(x) - f(a) - f'(a)(x - a)$ pour $x \in I$. La fonction $g$ est dérivable sur $I$, de dérivée $g'(x) = f'(x) - f'(a)$. Comme $f'$ est croissante, $g'(x) \leq 0$ pour $x \leq a$ et $g'(x) \geq 0$ pour $x \geq a$. Donc $g$ est décroissante sur $I \cap \,]-\infty, a]$ et croissante sur $I \cap [a, +\infty[$ (ce sont des intervalles), et $g(x) \geq g(a) = 0$ pour tout $x \in I$.

**2.** Soit $x, y \in I$, $t \in [0,1]$ et $m = tx + (1-t)y$, qui appartient à $I$ car $I$ est un intervalle. Par la question 1 en $a = m$ :
$$
f(x) \geq f(m) + f'(m)(x - m), \qquad f(y) \geq f(m) + f'(m)(y - m).
$$
On multiplie la première par $t \geq 0$, la seconde par $1 - t \geq 0$, et on ajoute :
$$
t f(x) + (1-t) f(y) \geq f(m) + f'(m)\big(tx + (1-t)y - m\big) = f(m).
$$
C'est l'inégalité de convexité : $f$ est convexe sur $I$.

**3.** Soit $h = -\ln$ sur l'intervalle $]0, +\infty[$ : $h'(x) = -\frac1x$ est croissante. Par la question 1 en $a = 1$ : $-\ln x \geq -\ln 1 - 1 \cdot (x - 1)$, soit $\ln x \leq x - 1$.

*Cas d'égalité.* Soit $k(x) = x - 1 - \ln x$ ; $k'(x) = 1 - \frac1x = \frac{x-1}{x}$ est strictement négative sur $]0,1[$ et strictement positive sur $]1, +\infty[$, donc $k$ est strictement décroissante sur $]0,1]$ et strictement croissante sur $[1, +\infty[$ : $k(x) > k(1) = 0$ pour $x \neq 1$.

## Erreurs fréquentes
- Utiliser $f''$ : $f$ n'est pas supposée deux fois dérivable.
- Oublier de vérifier que $m \in I$.
- Dans la question 3, appliquer le résultat à $\ln$ (qui est concave) sans changer de signe.
