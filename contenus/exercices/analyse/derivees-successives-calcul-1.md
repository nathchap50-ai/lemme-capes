---
id: derivees-successives-calcul-1
type: calcul
titre: "Formule de Leibniz : dérivée n-ième d'un produit"
notions: [derivees-successives]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '(x^2 - n(n-1)) \sin\left(x + n\frac{\pi}{2}\right) - 2nx\cos\left(x + n\frac{\pi}{2}\right)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x) = x^2 \sin x$. Pour $n \geq 2$, calcule $f^{(n)}(x)$, puis donne $f^{(n)}(0)$ selon les valeurs de $n$.

## Indices
1. Applique la formule de Leibniz avec $u(x) = x^2$ et $v = \sin$.
2. Seuls trois termes sont non nuls. Rappelle-toi $\sin^{(m)}(x) = \sin\left(x + m\frac{\pi}{2}\right)$.
3. Pour simplifier, utilise $\sin\left(\theta - \frac{\pi}{2}\right) = -\cos\theta$ et $\sin(\theta - \pi) = -\sin\theta$ avec $\theta = x + n\frac{\pi}{2}$.

## Étape clé
Écrire correctement les trois dérivées de $\sin$ d'ordres $n$, $n-1$, $n-2$, puis les ramener à la même phase $\theta = x + n\frac{\pi}{2}$.

## Corrigé
$u = x^2$ et $v = \sin$ sont de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$, avec $u' = 2x$, $u'' = 2$ et $u^{(k)} = 0$ pour $k \geq 3$. Par la formule de Leibniz, pour $n \geq 2$ :
$$
f^{(n)}(x) = x^2 \sin^{(n)}(x) + \binom{n}{1} 2x \sin^{(n-1)}(x) + \binom{n}{2} \cdot 2 \sin^{(n-2)}(x).
$$
Posons $\theta = x + n\frac{\pi}{2}$. Alors $\sin^{(n)}(x) = \sin\theta$, $\sin^{(n-1)}(x) = \sin\left(\theta - \frac{\pi}{2}\right) = -\cos\theta$ et $\sin^{(n-2)}(x) = \sin(\theta - \pi) = -\sin\theta$. Avec $\binom{n}{2} \cdot 2 = n(n-1)$ :
$$
f^{(n)}(x) = \left(x^2 - n(n-1)\right)\sin\left(x + n\frac{\pi}{2}\right) - 2nx\cos\left(x + n\frac{\pi}{2}\right).
$$
*Vérification pour $n = 2$.* La formule donne $(x^2 - 2)\sin(x + \pi) - 4x\cos(x + \pi) = (2 - x^2)\sin x + 4x\cos x$. Directement : $f' = 2x\sin x + x^2\cos x$, $f'' = 2\sin x + 4x\cos x - x^2\sin x$. Les deux coïncident.

*Valeur en $0$.* $f^{(n)}(0) = -n(n-1)\sin\left(n\frac{\pi}{2}\right)$. Donc $f^{(n)}(0) = 0$ si $n$ est pair ; si $n = 4p + 1$, $f^{(n)}(0) = -n(n-1)$ ; si $n = 4p + 3$, $f^{(n)}(0) = n(n-1)$.

*Contrôle pour $n = 3$.* En dérivant $f''$ ci-dessus, $f'''(x) = 6\cos x - 6x\sin x - x^2\cos x$, donc $f'''(0) = 6 = 3 \times 2$, conformément à la formule ($n = 3 = 4 \times 0 + 3$).

## Erreurs fréquentes
- Oublier les coefficients binomiaux $\binom{n}{1} = n$ et $\binom{n}{2}$.
- Se tromper de décalage de phase : $\sin^{(n-1)}(x) = \sin\left(x + (n-1)\frac{\pi}{2}\right)$.
- Appliquer la formule pour $n = 0$ ou $n = 1$ sans précaution : le terme en $\binom{n}{2}$ fait intervenir $\sin^{(n-2)}$, non défini pour $n < 2$.
