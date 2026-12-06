---
notions: [caracterisation-sequentielle]
origine: lemme
relecture: a-relire
---

## Énoncer la caractérisation séquentielle de la limite {#enonce}
$f(x) \to \ell$ quand $x \to a$ si et seulement si, pour **toute** suite $(x_n)$ d'éléments de $D$ tendant vers $a$, $f(x_n) \to \ell$.

## Caractérisation séquentielle de la continuité en $a \in D$ {#continuite}
$f$ est continue en $a$ si et seulement si pour toute suite $(x_n)$ de $D$ convergeant vers $a$, $f(x_n) \to f(a)$.

## Comment prouver qu'une fonction n'a pas de limite en $a$ ? {#non-existence}
Trouver deux suites de $D$ tendant vers $a$ dont les images ont des limites différentes (ou une suite dont l'image n'a pas de limite).

## Prouver que $\sin\frac{1}{x}$ n'a pas de limite en $0$ {#sinus-inverse}
$x_n = \frac{1}{2n\pi} \to 0$ avec $f(x_n) = 0$ ; $y_n = \frac{1}{2n\pi + \pi/2} \to 0$ avec $f(y_n) = 1$.

## Une suite $x_n \to a$ avec $f(x_n) \to \ell$ suffit-elle ? {#une-suite}
Non : pour $\sin\frac{1}{x}$, $x_n = \frac{1}{n\pi}$ donne $f(x_n) = 0$, et il n'y a pas de limite en $0$.

## Idée de la preuve du sens réciproque {#preuve-reciproque}
Par contraposée : si $f$ ne tend pas vers $\ell$, il existe $\varepsilon > 0$ et, pour chaque $n$, un $x_n \in D$ avec $|x_n - a| \leq \frac{1}{n+1}$ et $|f(x_n) - \ell| > \varepsilon$.

## Où l'indicatrice de $\mathbb{Q}$ est-elle continue ? {#indicatrice}
Nulle part : en tout $a$, une suite de rationnels et une suite d'irrationnels tendant vers $a$ ont pour images $1$ et $0$.
