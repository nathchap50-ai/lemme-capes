---
id: derivees-partielles-gradient-calcul-1
type: calcul
titre: "Gradient en coordonnées polaires"
notions: [derivees-partielles-gradient]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\|\nabla f(x,y)\| = \frac{1}{\sqrt{x^2+y^2}}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $U$ un ouvert de $\mathbb{R}^2$ ne contenant pas l'origine, $f : U \to \mathbb{R}$ de classe $C^1$, et $g(r, \theta) = f(r\cos\theta, r\sin\theta)$ pour les $(r, \theta)$, $r > 0$, tels que $(r\cos\theta, r\sin\theta) \in U$.

1. Exprime $\dfrac{\partial g}{\partial r}(r,\theta)$ et $\dfrac{\partial g}{\partial \theta}(r,\theta)$ à l'aide des dérivées partielles de $f$ au point $(r\cos\theta, r\sin\theta)$.
2. Montre que $\|\nabla f\|^2 = \left(\dfrac{\partial g}{\partial r}\right)^2 + \dfrac{1}{r^2}\left(\dfrac{\partial g}{\partial \theta}\right)^2$, les deux membres étant pris au même point.
3. Application : $f(x,y) = \arctan\dfrac{y}{x}$ sur le demi-plan $x > 0$. Calcule $\|\nabla f(x,y)\|$ à l'aide de la question 2, puis vérifie par un calcul direct.

## Indices
1. À $\theta$ fixé, $r \mapsto (r\cos\theta, r\sin\theta)$ est une courbe : applique la dérivée le long d'une courbe.
2. Pour la question 2, développe et utilise $\cos^2\theta + \sin^2\theta = 1$.
3. Sur $x > 0$, on peut prendre $\theta \in \left]-\frac\pi2, \frac\pi2\right[$, et alors $\arctan(\tan\theta) = \theta$.

## Étape clé
Les vecteurs $u_r = (\cos\theta, \sin\theta)$ et $u_\theta = (-\sin\theta, \cos\theta)$ forment une base orthonormée, et $\partial_r g = \langle \nabla f, u_r\rangle$, $\frac1r\partial_\theta g = \langle \nabla f, u_\theta\rangle$ : ce sont les coordonnées de $\nabla f$ dans cette base.

## Corrigé
**1.** Notons $M = (r\cos\theta, r\sin\theta)$. À $\theta$ fixé, la courbe $\gamma(r) = (r\cos\theta, r\sin\theta)$ a pour vecteur vitesse $(\cos\theta, \sin\theta)$ ; $f$ étant $C^1$, donc différentiable, la dérivée le long d'une courbe donne
$$
\frac{\partial g}{\partial r}(r,\theta) = \cos\theta\,\partial_1 f(M) + \sin\theta\,\partial_2 f(M).
$$
À $r$ fixé, la courbe $\theta \mapsto (r\cos\theta, r\sin\theta)$ a pour vecteur vitesse $(-r\sin\theta, r\cos\theta)$, d'où
$$
\frac{\partial g}{\partial \theta}(r,\theta) = -r\sin\theta\,\partial_1 f(M) + r\cos\theta\,\partial_2 f(M).
$$

**2.** Posons $p = \partial_1 f(M)$, $q = \partial_2 f(M)$. Alors
$$
\left(\frac{\partial g}{\partial r}\right)^2 + \frac{1}{r^2}\left(\frac{\partial g}{\partial \theta}\right)^2 = (p\cos\theta + q\sin\theta)^2 + (-p\sin\theta + q\cos\theta)^2 = p^2 + q^2 ,
$$
les doubles produits $\pm 2pq\cos\theta\sin\theta$ se compensant. C'est $\|\nabla f(M)\|^2$.

**3.** Pour $x > 0$, écrivons $(x,y) = (r\cos\theta, r\sin\theta)$ avec $r = \sqrt{x^2 + y^2}$ et $\theta \in \left]-\frac\pi2, \frac\pi2\right[$. Alors $\frac yx = \tan\theta$ et $g(r,\theta) = \arctan(\tan\theta) = \theta$. Donc $\partial_r g = 0$, $\partial_\theta g = 1$, et
$$
\|\nabla f(x,y)\| = \frac1r = \frac{1}{\sqrt{x^2+y^2}} .
$$
*Calcul direct.* $\partial_1 f(x,y) = \dfrac{-y/x^2}{1 + y^2/x^2} = \dfrac{-y}{x^2+y^2}$ et $\partial_2 f(x,y) = \dfrac{1/x}{1 + y^2/x^2} = \dfrac{x}{x^2+y^2}$, d'où $\|\nabla f\|^2 = \dfrac{x^2+y^2}{(x^2+y^2)^2} = \dfrac{1}{x^2+y^2}$.

Le gradient $\frac{1}{x^2+y^2}(-y, x)$ est orthoradial : il est orthogonal aux demi-droites issues de l'origine, qui sont les lignes de niveau de $f$.

## Erreurs fréquentes
- Oublier le facteur $r$ dans $\frac{\partial g}{\partial \theta}$, d'où une formule sans le $\frac{1}{r^2}$.
- Évaluer les dérivées partielles de $f$ en $(r, \theta)$ au lieu de $(r\cos\theta, r\sin\theta)$.
- Écrire $\arctan(\tan\theta) = \theta$ sans restreindre $\theta$ à $\left]-\frac\pi2, \frac\pi2\right[$.
