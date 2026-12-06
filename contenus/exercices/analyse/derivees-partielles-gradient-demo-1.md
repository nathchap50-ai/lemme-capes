---
id: derivees-partielles-gradient-demo-1
type: demonstration
titre: "Dérivée le long d'une courbe et lignes de niveau"
notions: [derivees-partielles-gradient]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: [capes-ext-bac3-2027]
confusions: [gradient-tangent-ligne-niveau]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $U$ un ouvert de $\mathbb{R}^2$, $f : U \to \mathbb{R}$ de classe $C^1$, $I$ un intervalle ouvert et $\gamma : I \to U$ dérivable. On admet que $f$, étant $C^1$, est différentiable en tout point de $U$.

1. Soit $t_0 \in I$. Montre que $f \circ \gamma$ est dérivable en $t_0$ et que $(f\circ\gamma)'(t_0) = \langle \nabla f(\gamma(t_0)), \gamma'(t_0) \rangle$.
2. On suppose que $f(\gamma(t)) = k$ pour tout $t \in I$. Montre que $\nabla f(\gamma(t))$ est orthogonal à $\gamma'(t)$ pour tout $t$.
3. Soit $a \in U$ tel que $\nabla f(a) \neq 0$. Montre que, parmi les vecteurs $u$ de norme $1$, la dérivée $D_uf(a)$ est maximale pour un unique $u$, que tu préciseras.

## Indices
1. Écris la différentiabilité en $b = \gamma(t_0)$ sous la forme $f(b+H) = f(b) + \langle \nabla f(b), H\rangle + \|H\|\,\varepsilon(H)$ avec $\varepsilon(H) \to 0$ quand $H \to 0$ et $\varepsilon(0) = 0$.
2. Applique-la avec $H = \gamma(t_0+s) - \gamma(t_0)$, divise par $s$ et étudie chaque terme quand $s \to 0$.
3. Pour la question 3, $D_uf(a) = \langle \nabla f(a), u \rangle$ ; pense au cas d'égalité de Cauchy-Schwarz.

## Étape clé
Contrôler le reste : $\frac{\|H_s\|}{|s|}$ reste borné parce que $\gamma$ est dérivable, et $\varepsilon(H_s) \to 0$ parce que $H_s \to 0$ (une fonction dérivable est continue).

## Corrigé
**1.** Soit $b = \gamma(t_0)$. Par différentiabilité de $f$ en $b$, il existe une fonction $\varepsilon$, définie au voisinage de $0$ dans $\mathbb{R}^2$, telle que $\varepsilon(0) = 0$, $\varepsilon(H) \to 0$ quand $H \to 0$, et
$$
f(b+H) = f(b) + \langle \nabla f(b), H \rangle + \|H\|\,\varepsilon(H).
$$
Pour $s \neq 0$ assez petit, posons $H_s = \gamma(t_0+s) - \gamma(t_0)$. Alors
$$
\frac{f(\gamma(t_0+s)) - f(\gamma(t_0))}{s} = \Big\langle \nabla f(b), \frac{H_s}{s} \Big\rangle + \frac{\|H_s\|}{s}\,\varepsilon(H_s).
$$
- $\frac{H_s}{s} \to \gamma'(t_0)$ par dérivabilité de $\gamma$, donc le premier terme tend vers $\langle \nabla f(b), \gamma'(t_0)\rangle$ (le produit scalaire est continu).
- $\left|\frac{\|H_s\|}{s}\right| = \left\|\frac{H_s}{s}\right\| \to \|\gamma'(t_0)\|$ : ce facteur est borné au voisinage de $0$.
- $\gamma$ est continue en $t_0$, donc $H_s \to 0$ et $\varepsilon(H_s) \to 0$.

Le second terme tend donc vers $0$, et $(f\circ\gamma)'(t_0) = \langle \nabla f(\gamma(t_0)), \gamma'(t_0)\rangle$.

**2.** $f \circ \gamma$ est constante sur l'intervalle $I$, donc de dérivée nulle. D'après 1, $\langle \nabla f(\gamma(t)), \gamma'(t)\rangle = 0$ pour tout $t \in I$ : le gradient est orthogonal au vecteur vitesse de toute courbe tracée sur une ligne de niveau. Il est donc normal à la ligne de niveau, et non tangent.

**3.** $f$ est différentiable en $a$, donc $D_uf(a) = \langle \nabla f(a), u\rangle$ (prendre $\gamma(t) = a + tu$ dans 1). Par l'inégalité de Cauchy-Schwarz, pour $\|u\| = 1$ :
$$
D_uf(a) \leq |\langle \nabla f(a), u\rangle| \leq \|\nabla f(a)\|.
$$
Pour $u_0 = \frac{\nabla f(a)}{\|\nabla f(a)\|}$, $D_{u_0}f(a) = \frac{\|\nabla f(a)\|^2}{\|\nabla f(a)\|} = \|\nabla f(a)\|$ : le maximum est atteint. Réciproquement, si $D_uf(a) = \|\nabla f(a)\|$, il y a égalité dans Cauchy-Schwarz, donc $u = \lambda \nabla f(a)$ ; comme $\langle \nabla f(a), u \rangle > 0$ et $\|u\| = 1$, on a $\lambda = \frac{1}{\|\nabla f(a)\|}$, c'est-à-dire $u = u_0$. Le maximum est atteint pour le seul vecteur $u_0$.

## Erreurs fréquentes
- Écrire « $f(\gamma(t_0+s)) - f(\gamma(t_0)) \approx \langle \nabla f, \gamma(t_0+s) - \gamma(t_0)\rangle$ » sans contrôler le reste : c'est tout le contenu de la preuve.
- Appliquer la formule avec $f$ seulement dotée de dérivées partielles : avec $\frac{xy}{x^2+y^2}$ et $\gamma(t) = (t,t)$, $f\circ\gamma$ n'est même pas continue en $0$.
- Oublier l'unicité dans la question 3, ou affirmer l'égalité de Cauchy-Schwarz sans préciser le signe de $\lambda$.
