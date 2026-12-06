---
notions: [courbes-polaires]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Paramétrage cartésien de la courbe $\rho = \rho(\theta)$ {#parametrage}
$x(\theta) = \rho(\theta)\cos\theta$, $y(\theta) = \rho(\theta)\sin\theta$, c'est-à-dire $\overrightarrow{OM}(\theta) = \rho(\theta)\,\vec u(\theta)$ avec $\vec u(\theta) = (\cos\theta, \sin\theta)$.

## Que représente un $\rho(\theta)$ négatif ? {#rho-negatif}
Le point $M(\theta)$ est sur la demi-droite dirigée par $-\vec u(\theta) = \vec u(\theta+\pi)$, à distance $|\rho(\theta)|$ de $O$. Il fait partie de la courbe.

## Vecteur vitesse dans le repère mobile {#vitesse}
$\dfrac{d\overrightarrow{OM}}{d\theta} = \rho'\,\vec u + \rho\,\vec v$, avec $\vec v(\theta) = \vec u(\theta + \frac\pi2)$ ; sa norme vaut $\sqrt{\rho^2 + \rho'^2}$.

## Angle $V$ entre $(OM)$ et la tangente, en un point $M \neq O$ {#angle-v}
$\tan V = \dfrac{\rho}{\rho'}$ si $\rho' \neq 0$ ; si $\rho' = 0$, la tangente est perpendiculaire à $(OM)$.

## Tangente en $O$ quand $\rho(\theta_0) = 0$ {#tangente-origine}
Si $\rho$ ne s'annule pas en $\theta \neq \theta_0$ voisin, la tangente en $M(\theta_0) = O$ est la droite d'angle polaire $\theta_0$, dirigée par $\vec u(\theta_0)$.

## Que donne $\rho(\theta+\pi) = -\rho(\theta)$ ? {#demi-periode}
$M(\theta + \pi) = M(\theta)$ : la courbe est entièrement tracée sur un intervalle de longueur $\pi$. Exemple : $\rho = \cos\theta$, cercle parcouru une fois sur $[0,\pi]$.

## Symétries : $\rho(-\theta) = \rho(\theta)$ et $\rho(-\theta) = -\rho(\theta)$ {#symetries}
Paire : symétrie par rapport à $(Ox)$. Impaire : symétrie par rapport à $(Oy)$.

## Asymptote quand $\rho(\theta) \to \pm\infty$ en $\theta_0$ {#asymptote}
Direction $\vec u(\theta_0)$. Si $Y(\theta) = \rho(\theta)\sin(\theta - \theta_0) \to \ell$, la droite $Y = \ell$ du repère $(O, \vec u(\theta_0), \vec v(\theta_0))$ est asymptote. Exemple : $\rho = \frac1\theta$, asymptote $y = 1$ quand $\theta \to 0^+$.

## Quelle courbe est $\rho = 2R\cos\theta$ ? {#cercle}
Le cercle de centre $(R, 0)$ et de rayon $|R|$ : $x^2 + y^2 = 2Rx$. Il passe par $O$.
