---
notions: [suites-complexes]
origine: lemme
relecture: a-relire
---

## Définir $z_n \to \ell$ pour une suite complexe {#definition}
$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |z_n - \ell| \leq \varepsilon$ : la définition réelle, avec le module.

## Convergence et parties réelle et imaginaire {#re-im}
$z_n \to \ell$ si et seulement si $\operatorname{Re} z_n \to \operatorname{Re} \ell$ et $\operatorname{Im} z_n \to \operatorname{Im} \ell$.

## Les trois inégalités qui prouvent l'équivalence avec les parties réelle et imaginaire {#inegalites}
$|\operatorname{Re} w| \leq |w|$, $|\operatorname{Im} w| \leq |w|$ et $|w| \leq |\operatorname{Re} w| + |\operatorname{Im} w|$.

## Si $(|z_n|)$ converge, $(z_n)$ converge-t-elle ? {#module}
Non : $z_n = (-1)^n$, ou $z_n = e^{in}$. Seul le sens direct est vrai : $z_n \to \ell$ entraîne $|z_n| \to |\ell|$.

## Quand la suite $(q^n)$, $q \in \mathbb{C}$, converge-t-elle ? {#geometrique}
Si et seulement si $|q| < 1$ (limite $0$) ou $q = 1$ (limite $1$).

## Pourquoi $(q^n)$ diverge si $|q| = 1$ et $q \neq 1$ ? {#module-un}
Une limite $\ell$ vérifierait $\ell = q\ell$, donc $\ell = 0$, et $|\ell| = 1$ : contradiction.

## Quelles notions réelles ne passent pas aux suites complexes ? {#ordre}
Tout ce qui utilise l'ordre : monotonie, majorant, limite $\pm\infty$, théorème de la limite monotone, encadrement direct. On passe par $|z_n|$, $\operatorname{Re} z_n$, $\operatorname{Im} z_n$.

## Limite de $z_{n+1} = a z_n + b$, $|a| < 1$ {#arithmetico-geometrique}
Avec $\omega = \frac{b}{1-a}$ : $z_n - \omega = a^n(z_0 - \omega)$, donc $z_n \to \omega$.
