---
notions: [longueur-arc]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Définis la longueur d'un arc paramétré $\gamma : [a,b] \to \mathbb{R}^2$ {#definition}
Si $\gamma = (x,y)$ est de classe $C^1$ : $L = \displaystyle\int_a^b \|\gamma'(t)\|\,dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt$.

## Longueur du graphe de $f$ de classe $C^1$ sur $[a,b]$ {#graphe}
$L = \displaystyle\int_a^b \sqrt{1 + f'(x)^2}\,dx$.

## Longueur d'un arc en coordonnées polaires {#polaire}
$L = \displaystyle\int_\alpha^\beta \sqrt{\rho(\theta)^2 + \rho'(\theta)^2}\,d\theta$, pour $\rho$ de classe $C^1$ sur $[\alpha,\beta]$. Ne pas oublier $\rho'$.

## Compare la longueur d'un arc et la distance entre ses extrémités {#corde}
$\|\gamma(b) - \gamma(a)\| \leq L(\gamma)$ : on écrit $\gamma(b) - \gamma(a) = \int_a^b \gamma'$ et on applique Cauchy-Schwarz à $\langle w, \int\gamma'\rangle$.

## La longueur dépend-elle du paramétrage ? {#invariance}
Non, pour un changement de paramètre $\varphi$ bijectif de classe $C^1$ entre segments (changement de variable avec $|\varphi'|$). Mais un parcours multiple compte plusieurs fois : $(\cos t, \sin t)$ sur $[0,4\pi]$ a pour longueur $4\pi$.

## Longueur d'une arche de cycloïde $x = R(t - \sin t)$, $y = R(1-\cos t)$ {#cycloide}
$\|\gamma'(t)\| = 2R\left|\sin\frac t2\right|$, d'où $L = 8R$ pour $t \in [0,2\pi]$.

## Longueur de la cardioïde $\rho = a(1+\cos\theta)$ {#cardioide}
$\sqrt{\rho^2+\rho'^2} = 2a\left|\cos\frac\theta2\right|$, d'où $L = 8a$. Sans la valeur absolue, on trouverait $0$.

## Une courbe bornée de longueur infinie {#infinie}
Le graphe de $x \mapsto x\sin\frac1x$ (prolongée par $0$) sur $[0,1]$, ou le flocon de Koch (périmètres $3\ell(\frac43)^n \to +\infty$).
