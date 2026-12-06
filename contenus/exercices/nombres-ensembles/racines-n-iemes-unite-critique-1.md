---
id: racines-n-iemes-unite-critique-1
type: critique
titre: "Une seule racine cubique de −8"
notions: [racines-n-iemes-unite]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [egalite-exp-sans-modulo, racine-n-ieme-sans-2kpi]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout dans $\mathbb{C}$ l'équation $z^3 = -8$. Trouve la ligne fautive et donne toutes les solutions.

## Raisonnement
1. On écrit $-8 = 8e^{i\pi}$ et on cherche $z$ sous la forme $re^{i\theta}$ avec $r > 0$.
2. Alors $z^3 = r^3 e^{3i\theta}$.
3. L'égalité des modules donne $r^3 = 8$, donc $r = 2$.
4. L'égalité $e^{3i\theta} = e^{i\pi}$ donne $3\theta = \pi$.
5. Donc $\theta = \frac{\pi}{3}$, et l'unique solution est $z = 2e^{i\pi/3} = 1 + i\sqrt{3}$.

## Indices
1. Le nombre réel $-2$ est-il solution ?
2. Que dire de deux réels $x$ et $y$ tels que $e^{ix} = e^{iy}$ ?

## Étape clé
$e^{ix} = e^{iy}$ équivaut à $x \equiv y \pmod{2\pi}$, et non à $x = y$.

## Corrigé
**La ligne 4 est fausse.** $e^{3i\theta} = e^{i\pi}$ équivaut à $3\theta = \pi + 2k\pi$ avec $k \in \mathbb{Z}$, soit $\theta = \frac{\pi}{3} + \frac{2k\pi}{3}$. Les valeurs $k = 0, 1, 2$ donnent trois nombres distincts ; les autres redonnent les mêmes.

Les solutions sont donc
$$
2e^{i\pi/3} = 1 + i\sqrt{3}, \qquad 2e^{i\pi} = -2, \qquad 2e^{5i\pi/3} = 1 - i\sqrt{3} .
$$
On vérifie par exemple $(-2)^3 = -8$.

## Erreurs fréquentes
- Accuser la ligne 5 : elle découle correctement de la ligne 4 ; l'erreur est en amont.
- Ajouter $2k\pi$ après la division : $\frac{\pi}{3} + 2k\pi$ ne donne qu'un seul nombre.
