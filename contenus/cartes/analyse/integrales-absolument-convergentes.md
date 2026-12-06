---
notions: [integrales-absolument-convergentes]
origine: lemme
relecture: a-relire
---

## Définir une intégrale absolument convergente {#definition}
$\int_a^b f$ (avec $f$ continue sur $[a,b[$) est absolument convergente si $\int_a^b \lvert f(t)\rvert\,\mathrm{d}t$ converge.

## Énonce le lien entre convergence absolue et convergence {#theoreme}
Si $\int_a^b f$ est absolument convergente, elle converge et $\left\lvert\int_a^b f\right\rvert \leq \int_a^b\lvert f\rvert$. La réciproque est fausse.

## Idée de la preuve de « absolue implique convergence » {#preuve}
$f = f^+ - f^-$ avec $f^\pm = \frac{\lvert f\rvert \pm f}{2}$ continues et $0 \leq f^\pm \leq \lvert f\rvert$ : comparaison de fonctions positives, puis linéarité.

## Exemple d'intégrale semi-convergente {#semi-convergente}
$\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ : convergente par intégration par parties sur $[1,x]$, non absolument convergente car $\lvert\sin t\rvert \geq \sin^2 t = \frac{1-\cos 2t}{2}$.

## Peut-on utiliser des équivalents pour une fonction qui change de signe ? {#equivalents-signe}
Non. $f(t) = \frac{\sin t}{\sqrt t}$ et $g(t) = f(t) + \frac{\sin^2 t}{t}$ sont équivalentes en $+\infty$, mais $\int_1^{+\infty} f$ converge et $\int_1^{+\infty} g$ diverge.

## Méthode pour une fonction de signe quelconque {#methode}
Majorer $\lvert f\rvert$ par une fonction positive d'intégrale convergente : par exemple $\lvert f(t)\rvert \leq \frac{C}{t^\alpha}$ au voisinage de $+\infty$ avec $\alpha > 1$. Sinon, tenter une intégration par parties sur un segment.
