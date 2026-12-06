---
id: points-critiques-deux-variables
titre: "Points critiques et extremums d'une fonction de deux variables"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[derivees-partielles-gradient]]", "[[extremum-local]]"]
ouvre_sur: []
voir_aussi: ["[[formule-taylor-young]]", "[[moindres-carres]]", "[[matrices-symetriques-reelles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $U$ un **ouvert** de $\mathbb{R}^2$, $f : U \to \mathbb{R}$ et $a \in U$.

- $f$ admet un **minimum local** en $a$ s'il existe $\rho > 0$ tel que $B(a,\rho) \subset U$ et $f(u) \geq f(a)$ pour tout $u \in B(a,\rho)$ ; il est **strict** si $f(u) > f(a)$ pour $u \neq a$. Même définition pour un maximum local ; un **extremum global** sur $U$ compare $f(a)$ à toutes les valeurs de $f$ sur $U$.
- Si $f$ est différentiable en $a$ et $\nabla f(a) = 0$, $a$ est un **point critique** de $f$.
- **Dérivées secondes.** Lorsqu'elles existent, $\dfrac{\partial^2 f}{\partial x^2} = \partial_1(\partial_1 f)$, $\dfrac{\partial^2 f}{\partial y \partial x} = \partial_2(\partial_1 f)$, $\dfrac{\partial^2 f}{\partial x \partial y} = \partial_1(\partial_2 f)$, $\dfrac{\partial^2 f}{\partial y^2} = \partial_2(\partial_2 f)$. $f$ est de **classe $C^2$** sur $U$ si ces quatre fonctions existent et sont continues sur $U$.
- **Théorème de Schwarz.** Si $f$ est de classe $C^2$ sur $U$, $\dfrac{\partial^2 f}{\partial x \partial y} = \dfrac{\partial^2 f}{\partial y \partial x}$ sur $U$.
- **Notations de Monge et hessienne.** Pour $f$ de classe $C^2$, on pose
$$
r = \frac{\partial^2 f}{\partial x^2}(a), \quad s = \frac{\partial^2 f}{\partial x \partial y}(a), \quad t = \frac{\partial^2 f}{\partial y^2}(a), \qquad H_f(a) = \begin{pmatrix} r & s \\ s & t \end{pmatrix}.
$$
$H_f(a)$ est la **matrice hessienne** de $f$ en $a$ ; son déterminant est $rt - s^2$.

## Énoncé

**Formule de Taylor-Young à l'ordre 2.** Si $f$ est de classe $C^2$ sur l'ouvert $U$ et $a \in U$, alors, quand $(h,k) \to (0,0)$,
$$
f(a_1+h, a_2+k) = f(a) + h\,\partial_1 f(a) + k\,\partial_2 f(a) + \frac12\big(rh^2 + 2shk + tk^2\big) + o(h^2+k^2).
$$

**Condition nécessaire d'ordre 1.** Si $f$ admet un extremum local en un point $a$ de l'**ouvert** $U$ et si $f$ est différentiable en $a$, alors $\nabla f(a) = 0$.

**Condition suffisante d'ordre 2.** Soit $f$ de classe $C^2$ sur l'ouvert $U$ et $a \in U$ un **point critique** de $f$.
- Si $rt - s^2 > 0$ et $r > 0$ : $f$ admet un **minimum local strict** en $a$.
- Si $rt - s^2 > 0$ et $r < 0$ : $f$ admet un **maximum local strict** en $a$.
- Si $rt - s^2 < 0$ : $f$ n'admet **pas d'extremum** local en $a$ (point col, ou point selle).
- Si $rt - s^2 = 0$ : **cas douteux**, on ne peut pas conclure avec les dérivées secondes.

Quand $rt - s^2 > 0$, on a $rt > s^2 \geq 0$, donc $r \neq 0$ et $r$, $t$ sont de même signe.

**Extremums globaux sur une partie fermée bornée.** Si $K$ est fermée, bornée, non vide et $f$ continue sur $K$, $f$ atteint ses bornes ([[fonctions-deux-variables]]). Un point où l'une est atteinte est soit un point intérieur à $K$, et alors un point critique si $f$ y est différentiable, soit un point du bord de $K$, qu'il faut étudier à part.

## Hypothèses à vérifier

- **Point intérieur (ouvert).** Sur le carré fermé $[0,1]^2$, $f(x,y) = x+y$ atteint son maximum en $(1,1)$, où $\nabla f = (1,1) \neq 0$.
- **La condition d'ordre 1 n'est pas suffisante.** $f(x,y) = x^2 - y^2$ : $\nabla f(0,0) = 0$, mais $f(x,0) = x^2 > 0$ et $f(0,y) = -y^2 < 0$ pour $x, y \neq 0$. Ici $r = 2$, $s = 0$, $t = -2$, $rt - s^2 = -4 < 0$.
- **Le signe de $r$ compte.** $f(x,y) = -x^2-y^2$ a $rt - s^2 = 4 > 0$ en $(0,0)$ et y admet un **maximum** ($r = -2$).
- **Cas douteux $rt - s^2 = 0$.** En $(0,0)$, les quatre fonctions $x^2+y^4$, $x^2-y^4$, $x^2$ et $x^2+y^3$ ont un gradient nul et la même hessienne $\begin{pmatrix} 2 & 0 \\ 0 & 0\end{pmatrix}$. La première a un minimum strict, la deuxième n'a pas d'extremum ($f(0,y) = -y^4 < 0 < f(x,0)$), la troisième un minimum non strict (nulle sur l'axe $x = 0$), la quatrième aucun extremum ($f(0,y) = y^3$ change de signe).
- **$C^2$ pour la symétrie de la hessienne.** Pour $g(x,y) = \dfrac{xy(x^2-y^2)}{x^2+y^2}$, $g(0,0) = 0$, on trouve $\partial_1 g(0,y) = -y$ et $\partial_2 g(x,0) = x$, d'où $\partial_2(\partial_1 g)(0,0) = -1$ et $\partial_1(\partial_2 g)(0,0) = 1$ : $g$ n'est pas $C^2$ en $(0,0)$ et la conclusion de Schwarz tombe.

## Démonstration

**Condition nécessaire.** Soit $\rho > 0$ comme dans la définition. La fonction partielle $\varphi : x \mapsto f(x, a_2)$ est définie sur l'intervalle ouvert $]a_1-\rho, a_1+\rho[$, dérivable en $a_1$ (de nombre dérivé $\partial_1 f(a)$), et admet un extremum local en $a_1$, point intérieur. Par la condition nécessaire en une variable ([[extremum-local]]), $\partial_1 f(a) = \varphi'(a_1) = 0$. De même pour $\partial_2 f(a)$.

**Condition suffisante (esquisse).** En un point critique, Taylor-Young donne $f(a+H) - f(a) = \frac12 Q(H) + o(\|H\|^2)$ avec $Q(h,k) = rh^2 + 2shk + tk^2$.
- *Cas $rt - s^2 > 0$, $r > 0$.* En complétant le carré, $rQ(h,k) = (rh+sk)^2 + (rt-s^2)k^2$, qui est $> 0$ si $(h,k) \neq (0,0)$ (si $k = 0$, alors $h \neq 0$ et le premier carré vaut $r^2h^2 > 0$). Donc $Q > 0$ sur le cercle unité ; $Q$ y est continue et le cercle est fermé borné, donc $Q \geq m > 0$ sur le cercle, puis $Q(H) \geq m\|H\|^2$ par homogénéité. On choisit $\rho$ tel que le reste soit inférieur à $\frac m4 \|H\|^2$ pour $\|H\| < \rho$ : alors $f(a+H) - f(a) \geq \frac m4\|H\|^2 > 0$ pour $0 < \|H\| < \rho$.
- *Cas $r < 0$* : appliquer le cas précédent à $-f$.
- *Cas $rt - s^2 < 0$.* On trouve deux vecteurs $u$, $v$ avec $Q(u) > 0 > Q(v)$ : si $r \neq 0$, $Q(1,0) = r$ et $Q(-s,r) = r(rt-s^2)$ sont de signes contraires ; si $r = 0$, alors $s \neq 0$ et $Q(1,k) = 2sk + tk^2$ prend les deux signes pour $k$ petit, selon le signe de $k$. Le long de la droite $\tau \mapsto a + \tau u$, $f(a+\tau u) - f(a) = \frac{\tau^2}{2}Q(u) + o(\tau^2)$ est du signe de $Q(u)$ pour $\tau \neq 0$ petit ; de même avec $v$. $f(a)$ n'est ni un minimum ni un maximum local.

## Exemples et contre-exemples

- **Un minimum local qui n'est pas global.** $f(x,y) = x^3 - 3x + y^2$ sur $\mathbb{R}^2$. $\nabla f = (3x^2 - 3, 2y)$ s'annule en $(1,0)$ et $(-1,0)$. On a $r = 6x$, $s = 0$, $t = 2$. En $(1,0)$ : $rt - s^2 = 12 > 0$, $r = 6 > 0$, minimum local strict, $f(1,0) = -2$. En $(-1,0)$ : $rt - s^2 = -12 < 0$, point col. Le minimum n'est pas global : $f(x,0) = x^3 - 3x \to -\infty$ quand $x \to -\infty$.
- **Un minimum global.** $f(x,y) = x^2 + xy + y^2 - 3x$. Le système $2x + y = 3$, $x + 2y = 0$ donne $(2,-1)$, avec $r = 2$, $s = 1$, $t = 2$, $rt - s^2 = 3 > 0$ : minimum local strict, $f(2,-1) = -3$. Il est global : $f(2+h,-1+k) = -3 + h^2 + hk + k^2$ et $h^2+hk+k^2 = (h+\frac k2)^2 + \frac34k^2 \geq 0$.
- **Sur un disque fermé.** $f(x,y) = x^2-y^2$ sur $D = \{x^2+y^2 \leq 1\}$. Seul point critique intérieur : $(0,0)$, point col. Sur le bord, $f(\cos\theta, \sin\theta) = \cos 2\theta$. Maximum $1$ en $(\pm1, 0)$, minimum $-1$ en $(0,\pm1)$ : les extremums globaux sont atteints sur le bord.
- **Moindres carrés.** Pour un nuage $(x_i,y_i)_{1\leq i\leq n}$ dont les $x_i$ ne sont pas tous égaux, $S(a,b) = \sum_{i=1}^n (y_i - ax_i - b)^2$ a un unique point critique, qui donne la droite de régression ([[moindres-carres]]).

## Erreurs classiques

- **« Le gradient est nul, donc il y a un extremum. »** Voir $x^2-y^2$. C'est la transposition en deux variables de l'assertion 1 du vrai/faux de la première épreuve bac+3 2026.
- **« $rt - s^2 > 0$, donc minimum. »** Il faut regarder le signe de $r$ (ou de $t$).
- **Trancher le cas $rt - s^2 = 0$**, dans un sens ou dans l'autre, sans étude supplémentaire (restriction à des droites ou des courbes, majoration directe).
- **Appliquer le test à un point qui n'est pas critique**, ou à un point du bord du domaine.
- **Conclure à un extremum global à partir d'un extremum local**, ou chercher les extremums globaux sur un fermé borné sans étudier le bord.
- **Mal calculer $s$** : c'est la dérivée croisée $\frac{\partial^2 f}{\partial x\partial y}(a)$, pas le produit $rt$ ni la somme des dérivées secondes.

## À l'oral

- **Hors programme du lycée général.** À l'oral bac+5, la complétion du carré qui sert à classer $Q(h,k) = rh^2 + 2shk + tk^2$ est celle de la forme canonique (**leçon 27**, second degré). Les problèmes d'optimisation à deux paramètres se ramènent souvent à une variable au lycée (**leçon 25**) ; la méthode des moindres carrés (**leçon 05**, statistique à deux variables) est l'exemple le plus parlant d'un point critique de fonction de deux variables. La **leçon 44** (économie, physique) en fournit d'autres.
- **Oral 1 bac+3** : énonce la condition nécessaire avec ses hypothèses (ouvert, différentiabilité) et sa preuve par les fonctions partielles, puis la condition suffisante avec $C^2$, point critique, $rt - s^2$ et le signe de $r$. Le jury attend le contre-exemple $x^2 - y^2$ et un exemple de cas douteux ($x^2 + y^4$ contre $x^2 - y^4$).

## Pour aller plus loin

$H_f(a)$ est symétrique réelle, donc diagonalisable en base orthonormée ([[matrices-symetriques-reelles]]) ; ses valeurs propres $\lambda_1, \lambda_2$ vérifient $\lambda_1\lambda_2 = rt - s^2$ et $\lambda_1 + \lambda_2 = r + t$. Le critère s'énonce alors en dimension quelconque : hessienne définie positive en un point critique, minimum local strict ; une valeur propre de chaque signe, pas d'extremum.
