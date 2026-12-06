---
notions: [derivee-reciproque]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de dérivation d'une réciproque {#enonce}
$f$ continue strictement monotone sur un intervalle $I$, $b \in f(I)$, $a = f^{-1}(b)$. Si $f$ est dérivable en $a$ avec $f'(a) \neq 0$, alors $f^{-1}$ est dérivable en $b$ et $(f^{-1})'(b) = \frac{1}{f'(f^{-1}(b))}$.

## Que se passe-t-il si $f'(a) = 0$ ? {#derivee-nulle}
$f^{-1}$ n'est pas dérivable en $b = f(a)$ : tangente verticale. Exemple : $x \mapsto x^3$ et $y \mapsto \sqrt[3]{y}$ en $0$.

## Quel argument clé utilise la démonstration ? {#argument}
La continuité de $f^{-1}$ (théorème de la bijection) : quand $y \to b$, $x = f^{-1}(y) \to a$ avec $x \neq a$, et le taux de $f^{-1}$ en $b$ est l'inverse du taux de $f$ en $a$.

## Pourquoi dériver $f(f^{-1}(y)) = y$ ne prouve-t-il rien ? {#mnemotechnique}
La formule de la composée suppose $f^{-1}$ dérivable, ce qui est à démontrer. Le calcul donne la valeur de la dérivée une fois la dérivabilité acquise.

## Dérivée de $\arctan$ {#arctan}
$\arctan'(y) = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}$ pour tout réel $y$.

## Dérivée de $\arcsin$ et ensemble de dérivabilité {#arcsin}
$\arcsin'(y) = \frac{1}{\sqrt{1 - y^2}}$ sur $]-1,1[$ ; pas de dérivabilité en $\pm 1$ car $\cos(\pm\frac{\pi}{2}) = 0$.

## Lecture géométrique {#geometrie}
Par la symétrie d'axe $y = x$, la tangente de pente $f'(a)$ en $(a,b)$ devient la tangente de pente $\frac{1}{f'(a)}$ en $(b,a)$ ; une tangente horizontale devient verticale.
