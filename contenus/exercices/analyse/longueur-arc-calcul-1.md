---
id: longueur-arc-calcul-1
type: calcul
titre: "Longueur d'une arche de cycloïde"
notions: [longueur-arc]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [longueur-sans-valeur-absolue]
reponse: '8R'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $R > 0$. La cycloïde est la trajectoire d'un point d'un cercle de rayon $R$ qui roule sans glisser sur l'axe des abscisses ; elle est paramétrée par
$$
x(t) = R(t - \sin t), \qquad y(t) = R(1 - \cos t), \qquad t \in \mathbb{R}.
$$
1. Calcule $\|\gamma'(t)\|$ pour $t \in [0,2\pi]$, sous une forme sans racine carrée.
2. Calcule l'abscisse curviligne $s(t)$ d'origine $0$ pour $t \in [0,2\pi]$.
3. En déduire la longueur $L$ d'une arche ($t \in [0, 2\pi]$) et comparer $L$ à la distance entre ses extrémités.

## Indices
1. Développe $(1-\cos t)^2 + \sin^2 t$.
2. $1 - \cos t = 2\sin^2\frac t2$.
3. Avant d'enlever la racine carrée, vérifie le signe de $\sin\frac t2$ sur $[0,2\pi]$.

## Étape clé
Passer de $\sqrt{4R^2\sin^2\frac t2}$ à $2R\sin\frac t2$ : c'est légitime parce que $\frac t2 \in [0,\pi]$, où le sinus est positif.

## Corrigé
**1.** $x'(t) = R(1-\cos t)$ et $y'(t) = R\sin t$, donc
$$
x'(t)^2 + y'(t)^2 = R^2\big(1 - 2\cos t + \cos^2 t + \sin^2 t\big) = 2R^2(1-\cos t) = 4R^2\sin^2\frac t2.
$$
Pour $t \in [0,2\pi]$, $\frac t2 \in [0,\pi]$ et $\sin\frac t2 \geq 0$, d'où $\|\gamma'(t)\| = 2R\sin\frac t2$.

**2.** Pour $t \in [0,2\pi]$ :
$$
s(t) = \int_0^t 2R\sin\frac u2\,du = \left[-4R\cos\frac u2\right]_0^t = 4R\left(1 - \cos\frac t2\right) = 8R\sin^2\frac t4.
$$

**3.** $L = s(2\pi) = 4R(1 - \cos\pi) = 8R$. Les extrémités sont $\gamma(0) = (0,0)$ et $\gamma(2\pi) = (2\pi R, 0)$, à distance $2\pi R \approx 6{,}28R$. On a bien $2\pi R \leq 8R$, conformément à l'inégalité « corde $\leq$ arc ».

## Erreurs fréquentes
- Écrire $\|\gamma'(t)\| = 2R\sin\frac t2$ sur un intervalle où $\sin\frac t2$ change de signe, par exemple $[0,4\pi]$ : on trouverait $0$ pour deux arches.
- Se tromper dans la primitive : une primitive de $\sin\frac u2$ est $-2\cos\frac u2$, pas $-\frac12\cos\frac u2$.
- Oublier le facteur $R$ dans $x'$ et $y'$.
