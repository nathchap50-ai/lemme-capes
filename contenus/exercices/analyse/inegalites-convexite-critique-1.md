---
id: inegalites-convexite-critique-1
type: critique
titre: "Une inégalité de tangente trop généreuse"
notions: [inegalites-convexite]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [convexite-hors-intervalle]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat veut démontrer que, pour tout réel $x$, $x^3 \geq 3x - 2$. Repère la ligne fausse, puis détermine l'ensemble exact des réels $x$ pour lesquels l'inégalité est vraie.

## Raisonnement
1. Soit $f : x \mapsto x^3$, deux fois dérivable sur $\mathbb{R}$, avec $f''(x) = 6x$.
2. Donc $f$ est convexe sur $\mathbb{R}$.
3. La tangente à la courbe de $f$ au point d'abscisse $1$ a pour équation $y = f(1) + f'(1)(x - 1) = 3x - 2$.
4. Une fonction convexe est au-dessus de ses tangentes, donc $x^3 \geq 3x - 2$ pour tout réel $x$.

## Indices
1. Quel est le signe de $f''(x)$ quand $x < 0$ ?
2. Calcule $f(-3)$ et la valeur de la tangente en $-3$.
3. Factorise $x^3 - 3x + 2$ : $1$ en est une racine double.

## Étape clé
La convexité se lit sur le signe de $f''$ sur **tout** l'intervalle : un signe positif « en général » ne suffit pas.

## Corrigé
**La ligne 2 est fausse.** $f''(x) = 6x$ est négative sur $]-\infty, 0]$ : $f$ est concave sur $]-\infty, 0]$ et convexe sur $[0, +\infty[$, avec un point d'inflexion en $0$. La ligne 4 n'est valable que pour $x$ dans un intervalle de convexité contenant $1$, soit $x \geq 0$.

**Ensemble exact.** $x^3 - 3x + 2$ s'annule en $1$ ; la division donne $x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x-1)^2(x+2)$. Comme $(x-1)^2 \geq 0$, l'inégalité $x^3 \geq 3x - 2$ équivaut à $x \geq -2$ ou $x = 1$, c'est-à-dire à $x \geq -2$. Elle est donc vraie sur $[-2, +\infty[$, fausse sur $]-\infty, -2[$ : par exemple $f(-3) = -27 < -11$.

Remarque : l'inégalité dépasse l'intervalle de convexité $[0, +\infty[$. La convexité donne une condition suffisante, pas l'ensemble exact.

## Erreurs fréquentes
- Ne vérifier le signe de $f''$ qu'en quelques points positifs.
- Croire que l'inégalité est fausse dès que $x < 0$ : elle reste vraie sur $[-2, 0[$.
- Oublier le facteur $(x-1)^2$ et conclure « $x \geq 1$ ».
