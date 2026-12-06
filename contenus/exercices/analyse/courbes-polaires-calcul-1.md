---
id: courbes-polaires-calcul-1
type: calcul
titre: "Limaçon ρ = 1 + 2 cos θ : tangentes"
notions: [courbes-polaires]
geste: appliquer
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [polaire-rho-positif]
reponse: 'y = \sqrt{3}\,x \text{ et } y = -\sqrt{3}\,x'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la courbe $\mathcal{L}$ d'équation polaire $\rho = 1 + 2\cos\theta$, $\theta \in \mathbb{R}$.

1. Justifie qu'il suffit d'étudier $\mathcal{L}$ pour $\theta \in [0,\pi]$, et précise comment obtenir le reste de la courbe.
2. Détermine les valeurs de $\theta \in [0,\pi]$ pour lesquelles $\rho(\theta) < 0$. Que représentent les points correspondants ?
3. Détermine les valeurs de $\theta \in [-\pi, \pi]$ pour lesquelles $\mathcal{L}$ passe par $O$, et les équations cartésiennes des tangentes en $O$.
4. Donne une équation cartésienne de la tangente à $\mathcal{L}$ au point de paramètre $\theta = \frac\pi2$.

## Indices
1. $\rho$ est $2\pi$-périodique et paire.
2. $1 + 2\cos\theta < 0$ équivaut à $\cos\theta < -\frac12$.
3. En un passage par $O$, la tangente est dirigée par $\vec u(\theta_0)$.
4. Le vecteur vitesse vaut $\rho'\vec u + \rho\vec v$ ; calcule-le en $\theta = \frac\pi2$, où $\vec u = \vec\jmath$ et $\vec v = -\vec\imath$.

## Étape clé
La question 3 : en $O$, on ne peut pas utiliser $\tan V = \rho/\rho'$ ; la tangente est la droite d'angle polaire $\theta_0$.

## Corrigé
**1.** $\rho$ est $2\pi$-périodique : $\theta \in [-\pi,\pi]$ suffit. $\rho$ est paire : $M(-\theta)$ est le symétrique de $M(\theta)$ par rapport à $(Ox)$. On étudie donc $[0,\pi]$, puis on complète par la symétrie d'axe $(Ox)$.

**2.** $\rho(\theta) < 0 \iff \cos\theta < -\frac12 \iff \theta \in \,]\frac{2\pi}3, \pi]$ (sur $[0,\pi]$). Pour ces valeurs, $M(\theta)$ est sur la demi-droite d'angle $\theta + \pi$ : comme $\theta \in \,]\frac{2\pi}3, \pi]$, il est dans la région $x > 0$, $y \leq 0$. Par exemple $M(\pi) = -1 \cdot \vec u(\pi) = (1, 0)$. Ces points forment, avec leurs symétriques, la **boucle intérieure** du limaçon, qui va de $O$ à $(1,0)$ et revient en $O$.

**3.** $\rho(\theta) = 0 \iff \cos\theta = -\frac12 \iff \theta = \pm\frac{2\pi}3$ (sur $[-\pi,\pi]$). Au voisinage de ces valeurs, $\rho$ ne s'annule qu'en elles, donc la tangente en $O$ est dirigée par $\vec u(\pm\frac{2\pi}3) = (-\frac12, \pm\frac{\sqrt3}2)$, de pente $\mp\sqrt3$. Les tangentes en $O$ sont les droites $y = -\sqrt3\,x$ (pour $\theta = \frac{2\pi}3$) et $y = \sqrt3\,x$ (pour $\theta = -\frac{2\pi}3$) : $O$ est un point double.

**4.** $\rho(\frac\pi2) = 1$, $\rho'(\theta) = -2\sin\theta$ donc $\rho'(\frac\pi2) = -2$. Avec $\vec u(\frac\pi2) = \vec\jmath$ et $\vec v(\frac\pi2) = -\vec\imath$ :
$$
\frac{d\overrightarrow{OM}}{d\theta}\Big(\frac\pi2\Big) = -2\,\vec\jmath + 1\cdot(-\vec\imath) = (-1, -2).
$$
Le point est $M(\frac\pi2) = (0,1)$ et la tangente est dirigée par $(1,2)$ : $y = 2x + 1$.

Vérification cartésienne : $x(\theta) = \cos\theta + 2\cos^2\theta$, $x'(\theta) = -\sin\theta - 4\cos\theta\sin\theta$, $x'(\frac\pi2) = -1$ ; $y(\theta) = \sin\theta + \sin 2\theta$, $y'(\theta) = \cos\theta + 2\cos 2\theta$, $y'(\frac\pi2) = -2$.

## Erreurs fréquentes
- Écarter $]\frac{2\pi}{3}, \pi]$ parce que $\rho < 0$ : on perd la boucle intérieure.
- Chercher la tangente en $O$ avec $\tan V = \rho/\rho'$, qui donne $0$ et n'a pas de sens en $O$.
- Confondre la pente de la droite d'angle $\frac{2\pi}{3}$ ($-\sqrt3$) avec $\tan\frac\pi3$.
