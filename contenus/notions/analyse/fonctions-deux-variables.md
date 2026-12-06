---
id: fonctions-deux-variables
titre: "Fonctions de deux variables : limites et continuité"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[continuite]]", "[[valeur-absolue-intervalles]]"]
ouvre_sur: ["[[derivees-partielles-gradient]]"]
voir_aussi: ["[[caracterisation-sequentielle]]", "[[bornes-atteintes]]"]
origine: lemme
relecture: a-relire
---

## Définition

On munit $\mathbb{R}^2$ de la norme euclidienne $\|(x,y)\| = \sqrt{x^2+y^2}$ ; la distance de $u$ à $v$ est $\|u-v\|$. La **boule ouverte** de centre $a$ et de rayon $r>0$ est $B(a,r) = \{u \in \mathbb{R}^2 : \|u-a\| < r\}$. Une partie $U$ de $\mathbb{R}^2$ est **ouverte** si pour tout $a \in U$ il existe $r>0$ tel que $B(a,r) \subset U$.

Soit $D \subset \mathbb{R}^2$, $f : D \to \mathbb{R}$ et $a = (a_1,a_2)$ un point de $D$ ou un point dont toute boule centrée en $a$ rencontre $D$ (par exemple $a = (0,0)$ pour $D = \mathbb{R}^2 \setminus \{(0,0)\}$).

- $f$ **tend vers** $\ell \in \mathbb{R}$ en $a$ si : pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que pour tout $(x,y) \in D$, $\|(x,y) - a\| < \eta \Rightarrow |f(x,y) - \ell| < \varepsilon$.
- Si $a \in D$, $f$ est **continue en $a$** si $f$ tend vers $f(a)$ en $a$. Elle est continue sur $D$ si elle l'est en tout point de $D$.
- Les **fonctions partielles** en $a$ sont $x \mapsto f(x, a_2)$ et $y \mapsto f(a_1, y)$, fonctions d'une variable.
- Pour $k \in \mathbb{R}$, la **ligne de niveau** $k$ est $\{(x,y) \in D : f(x,y) = k\}$ ; c'est une partie du plan. Le **graphe** de $f$, $\{(x,y,f(x,y)) : (x,y) \in D\}$, est une surface de l'espace.

On peut remplacer la norme euclidienne par $|x|+|y|$ ou $\max(|x|,|y|)$ sans changer la notion de limite : ces normes vérifient $\max(|x|,|y|) \leq \|(x,y)\| \leq |x|+|y| \leq 2\max(|x|,|y|)$.

## Énoncé

**Opérations.** Les projections $(x,y) \mapsto x$ et $(x,y) \mapsto y$ sont continues sur $\mathbb{R}^2$. Sommes, produits et quotients (à dénominateur non nul) de fonctions continues sont continus ; si $f : D \to I$ est continue et $g : I \to \mathbb{R}$ est continue sur l'intervalle $I$, alors $g \circ f$ est continue. En particulier, toute fonction polynomiale en $x$ et $y$ est continue sur $\mathbb{R}^2$.

**Caractérisation séquentielle.** $f$ tend vers $\ell$ en $a$ si et seulement si pour toute suite $(u_n)$ d'éléments de $D$ qui converge vers $a$, la suite $(f(u_n))$ converge vers $\ell$.

**Critère de non-existence.** S'il existe deux suites $(u_n)$ et $(v_n)$ de $D$ convergeant vers $a$ telles que $(f(u_n))$ et $(f(v_n))$ aient des limites différentes (ou si l'une n'a pas de limite), alors $f$ n'a pas de limite en $a$.

**Méthode des coordonnées polaires.** Soit $f$ définie sur $B((0,0),r_0) \setminus \{(0,0)\}$. S'il existe une fonction $g : \,]0,r_0[\, \to \mathbb{R}_+$ telle que $g(r) \to 0$ quand $r \to 0^+$ et
$$
\forall r \in \,]0,r_0[, \ \forall \theta \in \mathbb{R}, \quad |f(r\cos\theta, r\sin\theta) - \ell| \leq g(r),
$$
alors $f$ tend vers $\ell$ en $(0,0)$. La majoration doit être **indépendante de $\theta$**.

**Bornes atteintes.** Une partie $K$ de $\mathbb{R}^2$ est fermée si la limite de toute suite convergente d'éléments de $K$ appartient à $K$, bornée si elle est contenue dans une boule. Si $K$ est fermée, bornée et non vide, et si $f : K \to \mathbb{R}$ est continue, alors $f$ est bornée et atteint ses bornes.

## Hypothèses à vérifier

- **Continuité des fonctions partielles ne suffit pas.** Soit $f(x,y) = \dfrac{xy}{x^2+y^2}$ pour $(x,y) \neq (0,0)$ et $f(0,0) = 0$. On a $f(x,0) = 0$ et $f(0,y) = 0$ : les deux fonctions partielles en $(0,0)$ sont nulles, donc continues. Mais $f(t,t) = \frac12$ pour $t \neq 0$ : la suite $u_n = (\frac1n, \frac1n)$ tend vers $(0,0)$ et $f(u_n) = \frac12 \neq f(0,0)$. $f$ n'est pas continue en $(0,0)$.
- **Les droites ne suffisent pas.** Soit $f(x,y) = \dfrac{x^2y}{x^4+y^2}$ pour $(x,y) \neq (0,0)$. Le long de la droite $y = mx$ ($m \neq 0$), $f(x,mx) = \dfrac{mx^3}{x^4+m^2x^2} = \dfrac{mx}{x^2+m^2} \to 0$ ; le long des axes, $f$ est nulle. Pourtant, le long de la parabole $y = x^2$, $f(x,x^2) = \dfrac{x^4}{2x^4} = \frac12$. $f$ n'a pas de limite en $(0,0)$.
- **Majoration polaire uniforme en $\theta$.** Pour cette même fonction, $f(r\cos\theta, r\sin\theta) = \dfrac{r\cos^2\theta\sin\theta}{r^2\cos^4\theta + \sin^2\theta}$ tend vers $0$ quand $r \to 0$ **pour chaque $\theta$ fixé** (si $\sin\theta \neq 0$, le dénominateur tend vers $\sin^2\theta > 0$ ; si $\sin\theta = 0$, l'expression est nulle). Cela ne prouve rien : il manque une majoration par $g(r)$ valable pour tous les $\theta$ à la fois.
- **Fermé et borné pour les bornes atteintes.** $(x,y) \mapsto x$ est continue sur la boule ouverte $B((0,0),1)$, bornée, et n'y atteint ni $1$ ni $-1$ ; sur $\mathbb{R}^2$ (fermé non borné), elle n'est pas bornée.

## Démonstration

**Projections.** $|x - a_1| \leq \|(x,y) - a\|$ : il suffit de prendre $\eta = \varepsilon$.

**Un exemple de majoration.** Pour $f(x,y) = \dfrac{x^2y}{x^2+y^2}$ ($(x,y) \neq (0,0)$), comme $x^2 \leq x^2+y^2$, on a $|f(x,y)| \leq |y| \leq \|(x,y)\|$. Avec $\eta = \varepsilon$, $\|(x,y)\| < \eta$ entraîne $|f(x,y)| < \varepsilon$ : $f$ tend vers $0$ en $(0,0)$.

**Caractérisation séquentielle et opérations.** Les preuves sont celles du cas d'une variable ([[caracterisation-sequentielle]], [[continuite]]), en remplaçant $|x-a|$ par $\|(x,y)-a\|$. Pour le sens réciproque de la caractérisation, on raisonne par contraposée : si $f$ ne tend pas vers $\ell$, il existe $\varepsilon>0$ et, pour tout $n \geq 1$, un $u_n \in D$ tel que $\|u_n - a\| < \frac1n$ et $|f(u_n)-\ell| \geq \varepsilon$.

**Méthode polaire.** Soit $\varepsilon > 0$ et $\eta \in \,]0, r_0]$ tel que $g(r) < \varepsilon$ pour $0 < r < \eta$. Tout $(x,y)$ tel que $0 < \|(x,y)\| < \eta$ s'écrit $(r\cos\theta, r\sin\theta)$ avec $r = \|(x,y)\|$ et $\theta$ réel ; donc $|f(x,y) - \ell| \leq g(r) < \varepsilon$. C'est ici que sert l'indépendance en $\theta$ : $\eta$ ne dépend que de $\varepsilon$.

**Bornes atteintes (esquisse).** Si $f$ n'était pas majorée, il existerait $u_n = (x_n,y_n) \in K$ avec $f(u_n) \geq n$. La suite $(x_n)$ est bornée : on en extrait une sous-suite convergente (Bolzano-Weierstrass), puis de la sous-suite correspondante de $(y_n)$ une sous-suite convergente. On obtient $u_{\varphi(n)} \to b$, et $b \in K$ car $K$ est fermé. Par continuité, $f(u_{\varphi(n)}) \to f(b)$, ce qui contredit $f(u_{\varphi(n)}) \geq \varphi(n) \geq n$. Pour l'atteinte de la borne supérieure $M$, on extrait de même d'une suite $(u_n)$ telle que $f(u_n) \to M$. Voir [[bornes-atteintes]] pour le cas d'un segment.

## Exemples et contre-exemples

- **Continue.** $f(x,y) = \dfrac{x^3+y^3}{x^2+y^2}$, $f(0,0)=0$. Comme $|x|^3 \leq |x|(x^2+y^2)$ et $|y|^3 \leq |y|(x^2+y^2)$, $|f(x,y)| \leq |x|+|y| \leq 2\|(x,y)\|$ : $f$ est continue en $(0,0)$, et ailleurs par opérations.
- **Continue, utile pour la suite.** $f(x,y) = \dfrac{xy}{\sqrt{x^2+y^2}}$, $f(0,0)=0$. Comme $|xy| \leq \frac12(x^2+y^2)$, $|f(x,y)| \leq \frac12\|(x,y)\|$ : $f$ est continue en $(0,0)$. Elle n'y est pourtant pas différentiable ([[derivees-partielles-gradient]]).
- **Limites itérées.** $g(x,y) = \dfrac{x^2-y^2}{x^2+y^2}$. Pour $x \neq 0$ fixé, $g(x,y) \to 1$ quand $y \to 0$ ; pour $y \neq 0$ fixé, $g(x,y) \to -1$ quand $x \to 0$. Les deux limites itérées diffèrent, et $g$ n'a pas de limite en $(0,0)$ ($g(t,0) = 1$, $g(0,t) = -1$).
- **Lignes de niveau.** Pour $f(x,y) = x^2+y^2$ : cercle de centre $O$ et de rayon $\sqrt k$ si $k>0$, le point $O$ si $k=0$, l'ensemble vide si $k<0$. Pour $f(x,y) = xy$ : hyperbole d'asymptotes les axes si $k \neq 0$, réunion des deux axes si $k=0$.

## Erreurs classiques

- **Tester la limite le long des axes, ou de toutes les droites, et conclure.** Ces calculs peuvent montrer qu'il n'y a **pas** de limite (deux valeurs différentes), jamais qu'il y en a une.
- **Majorer en polaires par une quantité qui dépend de $\theta$** et qui n'est pas bornée en $\theta$, comme $\dfrac{r}{\sin^2\theta}$, puis conclure.
- **Confondre limite et limites itérées** : calculer $\lim_{x\to 0}\lim_{y \to 0} f(x,y)$ n'est pas étudier la limite de $f$ en $(0,0)$.
- **Oublier de vérifier la continuité en dehors du point délicat** : il faut dire que $f$ est continue sur $\mathbb{R}^2 \setminus \{(0,0)\}$ par opérations (quotient de fonctions polynomiales à dénominateur non nul).
- **Confondre ligne de niveau et graphe** : la ligne de niveau est une courbe du plan $(x,y)$, le graphe une surface de l'espace ; la ligne de niveau $k$ est la projection de l'intersection du graphe avec le plan $z = k$.

## À l'oral

- **Hors programme du lycée général** : les fonctions de deux variables n'y font pas l'objet d'un chapitre. Elles sont pourtant partout dans les situations proposées aux élèves (aire d'un rectangle en fonction de ses deux côtés, formules de physique, coût en fonction de deux quantités). À l'oral bac+5, cette culture sert dans la **leçon 44** (applications à d'autres disciplines) et la **leçon 25** (modélisation) ; les lignes de niveau donnent une lecture des cartes topographiques ou des isobares.
- **Oral 1 bac+3**, comme notion mise en jeu : donne la définition de la limite avec la norme, la caractérisation séquentielle, puis les deux contre-exemples ($\frac{xy}{x^2+y^2}$ pour les fonctions partielles, $\frac{x^2y}{x^4+y^2}$ pour les droites). Le jury attend que tu saches justifier une limite par une majoration explicite en $\|(x,y)\|$ ou en $r$, indépendante de $\theta$.

## Pour aller plus loin

Toutes les normes sur $\mathbb{R}^n$ sont équivalentes : la notion de limite ne dépend pas de la norme choisie. Les parties fermées bornées de $\mathbb{R}^n$ sont exactement les parties compactes. La suite naturelle est la différentiabilité ([[derivees-partielles-gradient]]).
