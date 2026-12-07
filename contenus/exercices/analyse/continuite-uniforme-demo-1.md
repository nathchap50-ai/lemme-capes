---
id: continuite-uniforme-demo-1
type: demonstration
titre: "Limite finie en +∞ et continuité uniforme"
notions: [continuite-uniforme]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [continue-donc-uniformement-continue, uniformement-continue-donc-lipschitzienne]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soit $f$ continue sur $[0, +\infty[$, admettant une limite finie $\ell$ en $+\infty$. Démontre que $f$ est uniformément continue sur $[0, +\infty[$.
2. Application. Montre que $g : x \mapsto \dfrac{\sin(x^3)}{1 + x}$ est uniformément continue sur $[0, +\infty[$, mais qu'elle n'y est pas lipschitzienne.
3. La réciproque de la question 1 est-elle vraie ?

## Indices
1. Choisis $A$ tel que $f$ reste à moins de $\frac\varepsilon2$ de $\ell$ sur $[A, +\infty[$.
2. Sur le segment $[0, A+1]$, applique le théorème de Heine.
3. Prends $\eta \leq 1$ : deux points à distance au plus $\eta$ sont alors soit tous deux dans $[0, A+1]$, soit tous deux dans $[A, +\infty[$.

## Étape clé
Découper $[0, +\infty[$ en $[0, A+1]$ (Heine) et $[A, +\infty[$ (proximité de la limite), avec un chevauchement de longueur $1$ : si $\eta \leq 1$, tout couple de points à distance au plus $\eta$ tombe entièrement dans l'un des deux morceaux.

## Corrigé
**1.** Soit $\varepsilon > 0$.

- *Au voisinage de $+\infty$.* Il existe $A \geq 0$ tel que $\lvert f(x) - \ell\rvert \leq \frac\varepsilon2$ pour tout $x \geq A$. Pour $x, y \geq A$, $\lvert f(x) - f(y)\rvert \leq \lvert f(x) - \ell\rvert + \lvert \ell - f(y)\rvert \leq \varepsilon$.
- *Sur un segment.* $f$ est continue sur le segment $[0, A+1]$ ; par le théorème de Heine, il existe $\eta_1 > 0$ tel que, pour $x, y \in [0, A+1]$, $\lvert x - y\rvert \leq \eta_1 \Rightarrow \lvert f(x) - f(y)\rvert \leq \varepsilon$.

Posons $\eta = \min(\eta_1, 1) > 0$, et soit $x \leq y$ dans $[0, +\infty[$ avec $y - x \leq \eta$.

- Si $y \leq A + 1$, alors $x, y \in [0, A+1]$ et $y - x \leq \eta_1$ : $\lvert f(x) - f(y)\rvert \leq \varepsilon$.
- Si $y > A + 1$, alors $x \geq y - 1 > A$ : $x, y \geq A$, et $\lvert f(x) - f(y)\rvert \leq \varepsilon$.

Le réel $\eta$ ne dépend que de $\varepsilon$ : $f$ est uniformément continue sur $[0, +\infty[$.

**2.** $g$ est continue sur $[0, +\infty[$ et $\lvert g(x)\rvert \leq \frac{1}{1+x} \to 0$ quand $x \to +\infty$. D'après la question 1, $g$ est uniformément continue sur $[0, +\infty[$.

*$g$ n'est pas lipschitzienne.* Pour $n \geq 1$, posons $x_n = (2n\pi)^{1/3}$ et $y_n = \left(2n\pi + \frac\pi2\right)^{1/3}$, de sorte que $g(x_n) = 0$ et $g(y_n) = \frac{1}{1 + y_n}$. Comme $y_n^3 - x_n^3 = \frac\pi2$ et $y_n^2 + x_ny_n + x_n^2 \geq 3x_n^2$,
$$
0 < y_n - x_n = \frac{y_n^3 - x_n^3}{y_n^2 + x_ny_n + x_n^2} \leq \frac{\pi}{6x_n^2}, \qquad\text{donc}\qquad \frac{\lvert g(y_n) - g(x_n)\rvert}{y_n - x_n} \geq \frac{6x_n^2}{\pi(1 + y_n)} .
$$
Ce minorant tend vers $+\infty$ (il est de l'ordre de $x_n$). Aucune constante $k$ ne peut donc vérifier $\lvert g(x) - g(y)\rvert \leq k\lvert x - y\rvert$ pour tous $x, y$ : le facteur $\frac{1}{1+x}$ écrase l'amplitude des oscillations de $\sin(x^3)$, pas leur raideur.

**3.** Non. $\sin$ est uniformément continue sur $[0, +\infty[$ (elle est $1$-lipschitzienne) et n'a pas de limite en $+\infty$. De même, $x \mapsto x$ est uniformément continue et tend vers $+\infty$.

## Erreurs fréquentes
- Traiter séparément $[0, A]$ et $[A, +\infty[$ sans chevauchement : deux points proches de part et d'autre de $A$ échappent aux deux cas.
- Appliquer Heine sur $[0, +\infty[$, qui n'est pas un segment.
- Choisir $A$ en fonction de $x$ : il ne doit dépendre que de $\varepsilon$.
