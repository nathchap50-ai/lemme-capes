---
notions: [limite-fonction]
origine: lemme
relecture: a-relire
---

## Définir $\lim_{x \to a} f(x) = \ell$ ($a$, $\ell$ réels) {#definition}
$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\ |x - a| \leq \delta \Rightarrow |f(x) - \ell| \leq \varepsilon$.

## Définir $\lim_{x \to +\infty} f(x) = +\infty$ {#plus-infini}
$\forall M \in \mathbb{R},\ \exists A \in \mathbb{R},\ \forall x \in D,\ x \geq A \Rightarrow f(x) \geq M$.

## Si $a \in D$ et $f$ a une limite en $a$ (définition non épointée), que vaut-elle ? {#convention}
$f(a)$ : il suffit de prendre $x = a$ dans la définition.

## Les quatre formes indéterminées {#formes-indeterminees}
$\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$ (et, sous forme exponentielle, $1^\infty$, $0^0$, $\infty^0$).

## $f(x) > 0$ au voisinage de $a$ et $f(x) \to \ell$ : que dire de $\ell$ ? {#inegalite-stricte}
Seulement $\ell \geq 0$. Exemple : $x \to 0^+$ avec $f(x) = x$.

## Non majorée sur $[0, +\infty[$ : tend vers $+\infty$ ? {#non-majoree}
Non : $x \mapsto x\sin x$ n'est pas majorée mais s'annule en chaque $k\pi$.

## Lever $\sqrt{x^2 + x} - x$ en $+\infty$ {#conjuguee}
Quantité conjuguée : $\frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + 1/x} + 1} \to \frac{1}{2}$.

## $\lim_{x \to 0} \frac{\sin x}{x}$ et pourquoi {#sinus}
$1$ : c'est le taux d'accroissement de $\sin$ en $0$, qui tend vers $\sin'(0) = \cos 0 = 1$.
