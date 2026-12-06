---
id: derivees-partielles-gradient
titre: "Dérivées partielles, gradient et plan tangent"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[fonctions-deux-variables]]", "[[derivabilite]]"]
ouvre_sur: ["[[points-critiques-deux-variables]]"]
voir_aussi: ["[[tangente-approximation-affine]]", "[[accroissements-finis]]", "[[cauchy-schwarz]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $U$ un ouvert de $\mathbb{R}^2$, $f : U \to \mathbb{R}$ et $a = (a_1,a_2) \in U$. On note $\langle \cdot,\cdot \rangle$ le produit scalaire canonique et $\|\cdot\|$ la norme euclidienne.

- **Dérivées partielles.** $f$ admet une dérivée partielle par rapport à $x$ en $a$ si $\dfrac{f(a_1+t,a_2) - f(a_1,a_2)}{t}$ a une limite finie quand $t \to 0$ ; on la note $\dfrac{\partial f}{\partial x}(a)$ ou $\partial_1 f(a)$. C'est le nombre dérivé en $a_1$ de la fonction partielle $x \mapsto f(x,a_2)$. Même définition pour $\dfrac{\partial f}{\partial y}(a) = \partial_2 f(a)$.
- **Dérivée selon un vecteur** $v \neq 0$ : $D_vf(a) = \lim\limits_{t \to 0} \dfrac{f(a+tv) - f(a)}{t}$ si elle existe.
- **Classe $C^1$.** $f$ est de classe $C^1$ sur $U$ si $\partial_1 f$ et $\partial_2 f$ existent en tout point de $U$ et sont continues sur $U$.
- **Différentiabilité.** $f$ est différentiable en $a$ s'il existe deux réels $p$ et $q$ tels que
$$
f(a_1+h, a_2+k) = f(a) + ph + qk + o\big(\|(h,k)\|\big) \quad \text{quand } (h,k) \to (0,0).
$$
On a alors $p = \partial_1 f(a)$ et $q = \partial_2 f(a)$. L'application linéaire $(h,k) \mapsto ph + qk$ est la **différentielle** de $f$ en $a$.
- **Gradient.** $\nabla f(a) = \big(\partial_1 f(a), \partial_2 f(a)\big)$. La différentiabilité s'écrit $f(a+H) = f(a) + \langle \nabla f(a), H\rangle + o(\|H\|)$ : c'est l'**approximation affine** (formule de Taylor à l'ordre 1).
- **Plan tangent.** Si $f$ est différentiable en $a$, le plan d'équation
$$
z = f(a) + \partial_1 f(a)(x-a_1) + \partial_2 f(a)(y-a_2)
$$
est le plan tangent au graphe de $f$ au point $(a_1,a_2,f(a))$. Un vecteur normal est $\big(\partial_1 f(a), \partial_2 f(a), -1\big)$.

## Énoncé

1. **Différentiable implique continue.** Si $f$ est différentiable en $a$, alors $f$ est continue en $a$, admet des dérivées partielles en $a$, et pour tout $v \neq 0$, $D_vf(a) = \langle \nabla f(a), v \rangle$.
2. **$C^1$ implique différentiable.** Si $f$ est de classe $C^1$ sur l'ouvert $U$, alors $f$ est différentiable en tout point de $U$ (et continue sur $U$).
3. **Dérivée le long d'une courbe.** Soit $I$ un intervalle et $\gamma = (x,y) : I \to U$ dérivable en $t_0$. Si $f$ est différentiable en $\gamma(t_0)$, alors $f \circ \gamma$ est dérivable en $t_0$ et
$$
(f\circ\gamma)'(t_0) = \partial_1 f(\gamma(t_0))\,x'(t_0) + \partial_2 f(\gamma(t_0))\,y'(t_0) = \langle \nabla f(\gamma(t_0)), \gamma'(t_0) \rangle.
$$
4. **Gradient et lignes de niveau.** Soit $f$ de classe $C^1$ sur $U$ et $\gamma : I \to U$ dérivable telle que $f(\gamma(t)) = k$ pour tout $t \in I$. Alors $\langle \nabla f(\gamma(t)), \gamma'(t)\rangle = 0$ : le gradient est **orthogonal** à la ligne de niveau. Si $\nabla f(a) \neq 0$, la tangente en $a$ à la ligne de niveau de $f$ passant par $a$ a pour équation $\partial_1 f(a)(x-a_1) + \partial_2 f(a)(y-a_2) = 0$.
5. **Plus grande pente.** Si $f$ est différentiable en $a$ et $\nabla f(a) \neq 0$, parmi les vecteurs unitaires $u$, $D_uf(a)$ est maximal pour $u = \dfrac{\nabla f(a)}{\|\nabla f(a)\|}$, et ce maximum vaut $\|\nabla f(a)\|$.

## Hypothèses à vérifier

- **Dérivées partielles en $a$ n'impliquent pas continuité en $a$.** Soit $f(x,y) = \dfrac{xy}{x^2+y^2}$, $f(0,0) = 0$. Comme $f(t,0) = 0 = f(0,t)$, les taux d'accroissement sont nuls : $\partial_1 f(0,0) = \partial_2 f(0,0) = 0$. Pourtant $f(t,t) = \frac12$ pour $t \neq 0$ : $f$ n'est pas continue en $(0,0)$, donc pas différentiable.
- **Continuité et dérivées partielles ne suffisent pas.** $g(x,y) = \dfrac{xy}{\sqrt{x^2+y^2}}$, $g(0,0)=0$, est continue en $(0,0)$ (car $|g| \leq \frac12\|(x,y)\|$) et $\partial_1 g(0,0) = \partial_2 g(0,0) = 0$. Si $g$ était différentiable, on aurait $g(h,k) = o(\|(h,k)\|)$ ; or $\dfrac{g(t,t)}{\|(t,t)\|} = \dfrac{t^2/(\sqrt2|t|)}{\sqrt2|t|} = \dfrac12$ pour $t \neq 0$.
- **$C^1$ est suffisant, pas nécessaire.** $\varphi(x,y) = (x^2+y^2)\sin\dfrac{1}{\sqrt{x^2+y^2}}$, $\varphi(0,0) = 0$, vérifie $|\varphi(h,k)| \leq \|(h,k)\|^2$ : elle est différentiable en $(0,0)$ de gradient nul. Mais pour $x>0$, $\partial_1 \varphi(x,0) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite quand $x \to 0^+$ : $\varphi$ n'est pas $C^1$.
- **La règle de dérivation le long d'une courbe exige la différentiabilité.** Avec $f = \frac{xy}{x^2+y^2}$ et $\gamma(t) = (t,t)$, $f\circ\gamma$ vaut $\frac12$ pour $t \neq 0$ et $0$ en $0$ : elle n'est pas dérivable en $0$, alors que la formule donnerait $\langle \nabla f(0,0), (1,1) \rangle = 0$.
- **$\nabla f(a) \neq 0$ pour parler de tangente à la ligne de niveau.** Pour $f(x,y) = xy$, $\nabla f(0,0) = 0$ et la ligne de niveau $0$ est la réunion des deux axes : pas de tangente unique en l'origine.

## Démonstration

**Énoncé 1.** Si $f(a+H) = f(a) + \langle \nabla f(a), H \rangle + o(\|H\|)$, le second membre tend vers $f(a)$ quand $H \to 0$ : continuité. Avec $H = tv$, $\dfrac{f(a+tv)-f(a)}{t} = \langle \nabla f(a), v \rangle + \dfrac{o(|t|)}{t} \to \langle \nabla f(a), v\rangle$ ; pour $v = (1,0)$ et $v = (0,1)$ on obtient les dérivées partielles, ce qui identifie $p$ et $q$.

**Énoncé 2.** Soit $r>0$ tel que $B(a,r) \subset U$ et $(h,k)$ avec $\|(h,k)\| < r$. On écrit
$$
f(a_1+h,a_2+k) - f(a) = \big[f(a_1+h,a_2+k) - f(a_1,a_2+k)\big] + \big[f(a_1,a_2+k) - f(a_1,a_2)\big].
$$
Les points $(a_1+s, a_2+k)$ pour $|s| \leq |h|$ restent dans $B(a,r)$. L'égalité des [[accroissements-finis]] appliquée aux fonctions partielles $s \mapsto f(a_1+s, a_2+k)$ et $s \mapsto f(a_1, a_2+s)$, dérivables, donne $\theta_1, \theta_2 \in \,]0,1[$ tels que le premier crochet vaille $h\,\partial_1 f(a_1+\theta_1h, a_2+k)$ et le second $k\,\partial_2 f(a_1, a_2+\theta_2k)$ (si $h=0$ ou $k=0$, le crochet correspondant est nul). Donc
$$
\big|f(a+(h,k)) - f(a) - h\,\partial_1 f(a) - k\,\partial_2 f(a)\big| \leq \|(h,k)\|\big(\varepsilon_1 + \varepsilon_2\big),
$$
avec $\varepsilon_1 = |\partial_1 f(a_1+\theta_1h, a_2+k) - \partial_1 f(a)|$ et $\varepsilon_2 = |\partial_2 f(a_1, a_2+\theta_2k) - \partial_2 f(a)|$, qui tendent vers $0$ quand $(h,k) \to (0,0)$ par **continuité** des dérivées partielles en $a$.

**Énoncé 3.** On écrit $f(b+H) = f(b) + \langle \nabla f(b), H\rangle + \|H\|\varepsilon(H)$ avec $b = \gamma(t_0)$, $\varepsilon(H) \to 0$ et $\varepsilon(0)=0$. Avec $H_s = \gamma(t_0+s) - \gamma(t_0)$ :
$$
\frac{f(\gamma(t_0+s)) - f(\gamma(t_0))}{s} = \Big\langle \nabla f(b), \frac{H_s}{s} \Big\rangle + \frac{\|H_s\|}{s}\,\varepsilon(H_s).
$$
Quand $s \to 0$, $\frac{H_s}{s} \to \gamma'(t_0)$, $\frac{\|H_s\|}{|s|}$ reste borné et $\varepsilon(H_s) \to 0$ car $H_s \to 0$.

**Énoncés 4 et 5.** Pour 4, on dérive $t \mapsto f(\gamma(t)) = k$ avec l'énoncé 3 ($f$ est différentiable car $C^1$). Pour 5, $D_uf(a) = \langle \nabla f(a), u\rangle \leq \|\nabla f(a)\|\,\|u\| = \|\nabla f(a)\|$ par l'[[cauchy-schwarz|inégalité de Cauchy-Schwarz]], avec égalité si et seulement si $u$ est un multiple positif de $\nabla f(a)$.

## Exemples et contre-exemples

- **Plan tangent.** $f(x,y) = x^2+y^2$ en $a = (1,1)$ : $f(a) = 2$, $\nabla f(a) = (2,2)$, plan tangent $z = 2 + 2(x-1) + 2(y-1)$, soit $z = 2x+2y-2$. Le gradient $(2,2)$ est porté par la droite $(Oa)$, orthogonale au cercle $x^2+y^2 = 2$ (ligne de niveau de $a$).
- **Tangente à une ligne de niveau.** $f(x,y) = xy$ en $a = (1,2)$ : $\nabla f(a) = (2,1)$. La ligne de niveau $xy = 2$ est le graphe de $x \mapsto \frac2x$, de vecteur tangent $(1,-2)$ en $a$ ; on vérifie $\langle (2,1),(1,-2)\rangle = 0$. Tangente : $2(x-1) + (y-2) = 0$.
- **Toutes les dérivées directionnelles, sans continuité.** $f(x,y) = \dfrac{x^2y}{x^4+y^2}$, $f(0,0)=0$. Pour $v = (\alpha,\beta)$ avec $\beta \neq 0$, $\dfrac{f(t\alpha,t\beta)}{t} = \dfrac{\alpha^2\beta}{t^2\alpha^4+\beta^2} \to \dfrac{\alpha^2}{\beta}$ ; pour $\beta = 0$ la limite est $0$. Toutes les $D_vf(0,0)$ existent, mais $f$ n'est pas continue en $(0,0)$ ([[fonctions-deux-variables]]). On note aussi que $v \mapsto D_vf(0,0)$ n'est pas linéaire.

## Erreurs classiques

- **« $f$ admet des dérivées partielles en $a$, donc elle est continue en $a$. »** Faux en deux variables, contrairement au cas d'une variable : voir $\frac{xy}{x^2+y^2}$.
- **Calculer une dérivée partielle en un point particulier avec la formule générale.** En $(0,0)$, pour une fonction définie par cas, il faut revenir au taux d'accroissement.
- **Oublier le terme $f(a)$ ou les décalages $(x-a_1)$ dans l'équation du plan tangent.** Contrôle : le point $(a_1,a_2,f(a))$ doit vérifier l'équation.
- **Confondre le plan tangent au graphe (dans l'espace) et la tangente à la ligne de niveau (dans le plan).**
- **« Le gradient est tangent à la ligne de niveau. »** Il lui est orthogonal ; c'est la direction de plus forte croissance.

## À l'oral

- **Hors programme du lycée général**, mais en continuité directe avec la **leçon 32** (nombre dérivé, approximation affine) : le plan tangent généralise la tangente, et le cas d'une fonction affine $f(x,y) = ax+by+c$ montre que $(a,b)$ est un vecteur normal à la droite $ax+by+c=0$, ce qui rejoint la **leçon 19** (produit scalaire dans le plan, vecteur normal). L'équation du plan tangent et son vecteur normal illustrent la **leçon 13** (droites et plans de l'espace). Le gradient de température ou de pression, les lignes de niveau d'une carte relèvent de la **leçon 44**.
- **Oral 1 bac+3** : attends-toi à devoir définir dérivées partielles et différentiabilité, à démontrer « $C^1$ implique différentiable » avec les accroissements finis, et à donner le contre-exemple $\frac{xy}{x^2+y^2}$ (dérivées partielles sans continuité).

## Pour aller plus loin

Si $f$ est $C^1$ et $\nabla f(a) \neq 0$, le théorème des fonctions implicites montre qu'au voisinage de $a$, la ligne de niveau de $a$ est une courbe régulière : c'est ce qui donne un sens à « la » tangente de l'énoncé 4. Les dérivées secondes et la hessienne servent à l'étude des [[points-critiques-deux-variables|points critiques]].
