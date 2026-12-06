---
id: systemes-differentiels-lineaires-vf-1
type: vrai-faux
titre: "Solutions bornées d'un système de rotation"
notions: [systemes-differentiels-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
On considère le système $x' = -2y$, $y' = 2x$ sur $\mathbb{R}$.

Assertion : « toutes les solutions de ce système sont bornées sur $\mathbb{R}$ ». Vrai ou faux ? Justifie.

## Indices
1. La matrice du système a-t-elle des valeurs propres réelles ?
2. Étudie la fonction $t \mapsto x(t)^2 + y(t)^2$.
3. Tu peux aussi dériver la première équation pour obtenir une équation d'ordre 2 sur $x$.

## Étape clé
Trouver une quantité conservée : la dérivée de $x^2 + y^2$ est nulle.

## Corrigé
L'assertion est **vraie**.

Soit $(x,y)$ une solution sur $\mathbb{R}$ et $N(t) = x(t)^2 + y(t)^2$. $N$ est dérivable et

$$
N'(t) = 2x(t)x'(t) + 2y(t)y'(t) = -4x(t)y(t) + 4y(t)x(t) = 0 .
$$

Sur l'intervalle $\mathbb{R}$, $N$ est donc constante, égale à $N(0) = x(0)^2 + y(0)^2$. Ainsi $\lvert x(t)\rvert \leq \sqrt{N(0)}$ et $\lvert y(t)\rvert \leq \sqrt{N(0)}$ pour tout $t$ : la solution est bornée.

**Expression explicite.** De $x' = -2y$, on tire $x'' = -2y' = -4x$, donc $x(t) = \lambda\cos 2t + \mu\sin 2t$, puis $y = -\frac{x'}{2} = \lambda\sin 2t - \mu\cos 2t$. La matrice $\begin{pmatrix}0&-2\\2&0\end{pmatrix}$ a pour valeurs propres $\pm 2i$, de partie réelle nulle : les solutions tournent sur des cercles centrés en l'origine.

## Erreurs fréquentes
- Conclure « faux » en cherchant des valeurs propres réelles et en n'en trouvant pas : l'absence de valeur propre réelle ne rend pas le système insoluble.
- Croire qu'une solution non nulle tend vers $0$ ou vers l'infini : avec des valeurs propres imaginaires pures, ni l'un ni l'autre.
- Oublier que $N' = 0$ n'entraîne $N$ constante que sur un intervalle (ici $\mathbb{R}$).
