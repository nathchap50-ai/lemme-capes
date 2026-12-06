---
id: courbes-polaires-vf-1
type: vrai-faux
titre: "Où se trouve le cercle ρ = cos θ ?"
notions: [courbes-polaires]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: [capes-ext-bac3-2027]
confusions: [polaire-rho-positif]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On note $\mathcal{C}$ l'ensemble des points $M(\theta) = O + \cos\theta\,\vec u(\theta)$ pour $\theta \in [0,\pi]$, où $\vec u(\theta) = \cos\theta\,\vec\imath + \sin\theta\,\vec\jmath$.

Assertion : « $\mathcal{C}$ est contenu dans le demi-plan $y \geq 0$, puisque $\sin\theta \geq 0$ pour tout $\theta \in [0,\pi]$. » Vrai ou faux ? Justifie, puis décris $\mathcal{C}$.

## Indices
1. Écris les coordonnées $x(\theta)$ et $y(\theta)$ de $M(\theta)$.
2. Quel est le signe de $\cos\theta$ pour $\theta \in \,]\frac\pi2, \pi[$ ?
3. Calcule $M(\frac{3\pi}{4})$.

## Étape clé
Voir que $y(\theta) = \cos\theta\sin\theta$ fait intervenir le signe de $\rho = \cos\theta$, et pas seulement celui de $\sin\theta$.

## Corrigé
**L'assertion est fausse.** $x(\theta) = \cos^2\theta$ et $y(\theta) = \cos\theta\sin\theta = \frac12\sin(2\theta)$. Pour $\theta = \frac{3\pi}4$ : $\cos\theta = -\frac{\sqrt2}2$, $\sin\theta = \frac{\sqrt2}2$, donc $M(\frac{3\pi}{4}) = (\frac12, -\frac12)$, qui n'est pas dans le demi-plan $y \geq 0$. L'argument « $\sin\theta \geq 0$ » oublie que $\rho(\theta) = \cos\theta$ est négatif sur $]\frac\pi2, \pi[$ : le point est alors sur la demi-droite d'angle $\theta + \pi$, sous l'axe des abscisses.

**Description de $\mathcal{C}$.** Pour tout $\theta$, $x^2 + y^2 = \cos^2\theta = x$, donc $M(\theta)$ est sur le cercle $\Gamma$ de centre $(\frac12, 0)$ et de rayon $\frac12$. Réciproquement, $(x(\theta), y(\theta)) = \left(\frac{1+\cos 2\theta}{2}, \frac{\sin 2\theta}{2}\right)$ et $2\theta$ décrit $[0, 2\pi]$ : on obtient tout le cercle $\Gamma$. Donc $\mathcal{C} = \Gamma$ ; la moitié $y < 0$ correspond à $\theta \in \,]\frac\pi2, \pi[$.

## Erreurs fréquentes
- Restreindre l'étude aux $\theta$ tels que $\cos\theta \geq 0$ et ne tracer qu'un demi-cercle.
- Montrer l'inclusion $\mathcal{C} \subset \Gamma$ sans la réciproque.
