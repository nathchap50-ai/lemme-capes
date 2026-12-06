---
notions: [derivees-partielles-gradient]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Définis $\frac{\partial f}{\partial x}(a)$ pour $f$ définie sur un ouvert $U$ de $\mathbb{R}^2$ et $a = (a_1,a_2) \in U$ {#derivee-partielle}
C'est la limite finie, si elle existe, de $\dfrac{f(a_1+t,a_2) - f(a_1,a_2)}{t}$ quand $t \to 0$ : le nombre dérivé en $a_1$ de $x \mapsto f(x,a_2)$.

## Définis « $f$ est différentiable en $a$ » {#differentiable}
Il existe $p, q$ réels tels que $f(a_1+h,a_2+k) = f(a) + ph + qk + o(\|(h,k)\|)$ quand $(h,k) \to (0,0)$. Alors $p = \partial_1 f(a)$ et $q = \partial_2 f(a)$.

## Des dérivées partielles en $a$ entraînent-elles la continuité en $a$ ? {#partielles-continuite}
Non. $f(x,y) = \frac{xy}{x^2+y^2}$, $f(0,0)=0$ : $\partial_1 f(0,0) = \partial_2 f(0,0) = 0$, mais $f(t,t) = \frac12$ pour $t \neq 0$.

## Range les implications entre $C^1$, différentiable, continue, dérivées partielles {#implications}
$C^1$ sur $U$ $\Rightarrow$ différentiable en $a$ $\Rightarrow$ (continue en $a$ et dérivées partielles en $a$). Aucune réciproque n'est vraie, et « dérivées partielles en $a$ » n'entraîne pas « continue en $a$ ».

## Une fonction différentiable en $a$ mais pas $C^1$ {#diff-pas-c1}
$(x^2+y^2)\sin\frac{1}{\sqrt{x^2+y^2}}$, prolongée par $0$ : différentiable en $(0,0)$ (majorée par $\|(x,y)\|^2$), mais $\partial_1 f(x,0) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0^+$.

## Équation du plan tangent au graphe de $f$ en $(a_1,a_2,f(a))$ {#plan-tangent}
$z = f(a) + \partial_1 f(a)(x-a_1) + \partial_2 f(a)(y-a_2)$, si $f$ est différentiable en $a$. Vecteur normal : $(\partial_1 f(a), \partial_2 f(a), -1)$.

## Dérivée de $t \mapsto f(\gamma(t))$ {#composee}
Si $\gamma$ est dérivable en $t_0$ et $f$ différentiable en $\gamma(t_0)$ : $(f\circ\gamma)'(t_0) = \langle \nabla f(\gamma(t_0)), \gamma'(t_0)\rangle = \partial_1 f\, x'(t_0) + \partial_2 f\, y'(t_0)$, dérivées partielles prises en $\gamma(t_0)$.

## Position du gradient par rapport aux lignes de niveau {#niveau}
Pour $f$ de classe $C^1$, $\nabla f(a)$ est orthogonal à la ligne de niveau passant par $a$. Si $\nabla f(a) \neq 0$, tangente : $\partial_1 f(a)(x-a_1) + \partial_2 f(a)(y-a_2) = 0$.

## Dans quelle direction $f$ croît-elle le plus vite en $a$ ? {#plus-grande-pente}
Dans la direction de $\nabla f(a)$ (si non nul) : $D_uf(a) = \langle \nabla f(a), u \rangle \leq \|\nabla f(a)\|$ pour $\|u\| = 1$ (Cauchy-Schwarz), avec égalité pour $u = \nabla f(a)/\|\nabla f(a)\|$.
