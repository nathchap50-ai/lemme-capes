---
id: longueur-arc-calcul-1
type: calcul
titre: "Une spirale qui tourne une infinité de fois en longueur finie"
notions: [longueur-arc, courbes-polaires]
utilise: [integrales-generalisees]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\lim_{T\to+\infty} L(T) = \frac{\sqrt{1+k^2}}{k}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $k > 0$ et la spirale logarithmique d'équation polaire $\rho = e^{-k\theta}$, $\theta \geq 0$.

1. Montre que, quand $\theta$ décrit $[0, +\infty[$, la spirale fait une infinité de tours autour de $O$ et que $M(\theta) \to O$.
2. Pour $T > 0$, calcule la longueur $L(T)$ de l'arc correspondant à $\theta \in [0, T]$, puis la limite de $L(T)$ quand $T \to +\infty$.
3. Compare avec la spirale hyperbolique $\rho = \frac1\theta$, $\theta \in [1, T]$ : la longueur reste-t-elle bornée quand $T \to +\infty$ ?

## Indices
1. Pour une courbe polaire, $\|\gamma'(\theta)\| = \sqrt{\rho^2 + \rho'^2}$.
2. Pour la question 3, minore $\sqrt{\rho^2 + \rho'^2}$ par $\lvert\rho\rvert$.

## Étape clé
$\sqrt{\rho^2 + \rho'^2} = \sqrt{1+k^2}\,e^{-k\theta}$ est intégrable sur $[0, +\infty[$ : la longueur totale est finie, bien que l'angle $\theta$ tende vers $+\infty$.

## Corrigé
**1.** $M(\theta) = e^{-k\theta}\vec u(\theta)$ : l'angle polaire $\theta$ tend vers $+\infty$, donc la demi-droite $[OM(\theta))$ fait une infinité de tours, et $OM(\theta) = e^{-k\theta} \to 0$.

**2.** $\rho$ est de classe $C^1$, $\rho' = -k e^{-k\theta}$, donc $\sqrt{\rho^2 + \rho'^2} = \sqrt{1 + k^2}\,e^{-k\theta}$ et
$$
L(T) = \int_0^T \sqrt{1+k^2}\,e^{-k\theta}\,\mathrm{d}\theta = \frac{\sqrt{1+k^2}}{k}\left(1 - e^{-kT}\right) \xrightarrow[T\to+\infty]{} \frac{\sqrt{1+k^2}}{k} .
$$
Pour $k = 1$, la longueur totale vaut $\sqrt2$. La distance de $M(0) = (1, 0)$ au point limite $O$ vaut $1 \leq \frac{\sqrt{1+k^2}}{k}$, comme l'impose l'inégalité « corde $\leq$ arc ».

**3.** Pour $\rho = \frac1\theta$ sur $[1, T]$, $\sqrt{\rho^2 + \rho'^2} \geq \lvert\rho\rvert = \frac1\theta$, donc
$$
L(T) \geq \int_1^T \frac{\mathrm{d}\theta}{\theta} = \ln T \xrightarrow[T\to+\infty]{} +\infty .
$$
Les deux spirales s'enroulent autour de $O$ en faisant une infinité de tours, mais seule la spirale logarithmique a une longueur totale finie : son rayon décroît assez vite (exponentiellement) pour que la somme des longueurs des tours converge.

## Erreurs fréquentes
- Oublier $\rho'$ dans l'intégrande et trouver $\frac1k$.
- Croire qu'une infinité de tours impose une longueur infinie.
- Pour la spirale hyperbolique, calculer exactement $\int \sqrt{\frac{1}{\theta^2} + \frac{1}{\theta^4}}$ alors qu'une minoration suffit.
