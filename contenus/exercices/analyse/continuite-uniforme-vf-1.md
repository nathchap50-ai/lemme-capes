---
id: continuite-uniforme-vf-1
type: vrai-faux
titre: "Continue et bornée sur R"
notions: [continuite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [continue-donc-uniformement-continue]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute fonction continue et bornée sur $\mathbb{R}$ est uniformément continue sur $\mathbb{R}$.

## Indices
1. Une fonction bornée peut osciller de plus en plus vite. Laquelle ?
2. Pense à $x \mapsto \sin(x^2)$.
3. Cherche $x_n$ et $y_n$ tels que $x_n^2 = n\pi + \frac{\pi}{2}$ et $y_n^2 = n\pi$, puis calcule $x_n - y_n$ avec la quantité conjuguée.

## Étape clé
Montrer que $x_n - y_n \to 0$ : $\sqrt{n\pi + \frac{\pi}{2}} - \sqrt{n\pi} = \dfrac{\pi/2}{\sqrt{n\pi + \pi/2} + \sqrt{n\pi}}$.

## Corrigé
**Faux.** Soit $f(x) = \sin(x^2)$, continue sur $\mathbb{R}$ et bornée par $1$.

Pour $n \geq 1$, posons $x_n = \sqrt{n\pi + \frac{\pi}{2}}$ et $y_n = \sqrt{n\pi}$. Alors
$$
x_n - y_n = \frac{x_n^2 - y_n^2}{x_n + y_n} = \frac{\pi/2}{\sqrt{n\pi + \pi/2} + \sqrt{n\pi}} \xrightarrow[n \to +\infty]{} 0,
$$
tandis que $f(x_n) = \sin\left(n\pi + \frac{\pi}{2}\right) = (-1)^n$ et $f(y_n) = \sin(n\pi) = 0$, donc $|f(x_n) - f(y_n)| = 1$ pour tout $n$.

Avec $\varepsilon_0 = 1$ : pour tout $\eta > 0$, il existe $n$ tel que $|x_n - y_n| \leq \eta$ et $|f(x_n) - f(y_n)| = 1 > \frac12$. La définition de la continuité uniforme est donc en défaut pour $\varepsilon = \frac12$ : $f$ n'est pas uniformément continue sur $\mathbb{R}$.

## Erreurs fréquentes
- Invoquer le théorème de Heine sur $\mathbb{R}$, qui n'est pas un segment.
- Proposer $x \mapsto x^2$ : elle n'est pas bornée, donc ne répond pas à la question.
- Proposer $\sin$ : elle est $1$-lipschitzienne, donc uniformément continue.
