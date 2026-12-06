---
id: integrales-generalisees-critique-1
type: critique
titre: "Une fonction impaire sur toute la droite"
notions: [integrales-generalisees]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [integrale-limite-symetrique]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève de licence affirme que $\displaystyle\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\,\mathrm{d}x = 0$. Repère la ligne fausse, explique l'erreur et donne la nature de l'intégrale.

## Raisonnement
1. La fonction $f : x \mapsto \frac{x}{1+x^2}$ est continue sur $\mathbb{R}$ et impaire.
2. Pour tout $A > 0$, par imparité, $\int_{-A}^{A} f(x)\,\mathrm{d}x = 0$.
3. Donc l'intégrale converge et vaut $\lim\limits_{A\to+\infty}\int_{-A}^{A} f(x)\,\mathrm{d}x = 0$.

## Indices
1. Rappelle la définition de la convergence d'une intégrale impropre en ses deux bornes.
2. Calcule $\int_0^A f(x)\,\mathrm{d}x$.
3. Une intégrale impropre aux deux bornes converge si et seulement si chacune des deux moitiés converge.

## Étape clé
Les deux bornes $-\infty$ et $+\infty$ doivent être traitées par deux limites **indépendantes** ; lier les bornes ($-A$ et $A$) fabrique des compensations.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : par définition, $\int_{-\infty}^{+\infty} f$ converge si $\int_{-\infty}^{0} f$ et $\int_0^{+\infty} f$ convergent toutes les deux. La limite symétrique $\lim_{A\to+\infty}\int_{-A}^A f$ peut exister sans que l'intégrale converge.

Ici, pour $A > 0$,

$$
\int_0^A \frac{x}{1+x^2}\,\mathrm{d}x = \frac12\ln(1+A^2) \xrightarrow[A\to+\infty]{} +\infty,
$$

donc $\int_0^{+\infty} f$ diverge, et $\int_{-\infty}^{+\infty} f$ **diverge**.

L'imparité ne sert qu'une fois la convergence établie : si $g$ est impaire et si $\int_0^{+\infty} g$ converge, alors $\int_{-\infty}^{+\infty} g$ converge et vaut $0$.

## Erreurs fréquentes
- Utiliser une parité ou une symétrie avant d'avoir montré la convergence.
- Confondre la définition avec la « valeur principale » $\lim_{A\to+\infty}\int_{-A}^{A}$, qui n'est pas au programme et ne caractérise pas la convergence.
