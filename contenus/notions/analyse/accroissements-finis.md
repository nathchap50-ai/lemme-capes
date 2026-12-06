---
id: accroissements-finis
titre: "Égalité et inégalité des accroissements finis"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-de-rolle]]"]
ouvre_sur: ["[[sens-de-variation-derivee]]", "[[limite-de-la-derivee]]"]
voir_aussi: ["[[suites-recurrentes]]", "[[taylor-reste-integral]]", "[[fonctions-valeurs-complexes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Égalité des accroissements finis (EAF).** Soit $a < b$ et $f : [a,b] \to \mathbb{R}$ continue sur $[a,b]$ et dérivable sur $]a,b[$. Il existe $c \in \,]a,b[$ tel que
$$
f(b) - f(a) = f'(c)\,(b-a).
$$
Géométriquement : en un point d'abscisse strictement comprise entre $a$ et $b$, la tangente est parallèle à la corde joignant $(a, f(a))$ et $(b, f(b))$. Cinématiquement : la vitesse moyenne sur $[a,b]$ est atteinte comme vitesse instantanée à un instant $c$.

**Inégalité des accroissements finis (IAF).**

- *Forme encadrée.* Sous les mêmes hypothèses, si $m \leq f'(x) \leq M$ pour tout $x \in \,]a,b[$, alors $m(b-a) \leq f(b) - f(a) \leq M(b-a)$.
- *Forme lipschitzienne.* Soit $I$ un **intervalle** et $f : I \to \mathbb{R}$ dérivable sur $I$, avec $|f'(x)| \leq k$ pour tout $x \in I$. Alors pour tous $x, y \in I$, $|f(x) - f(y)| \leq k\,|x - y|$ : $f$ est $k$-lipschitzienne sur $I$.

L'inégalité reste vraie pour une fonction à valeurs complexes, alors que l'égalité devient fausse (voir [[fonctions-valeurs-complexes]]).

## Hypothèses à vérifier

- **Continuité sur $[a,b]$.** $f(x) = x$ sur $[0,1[$, $f(1) = 0$ : $f(1) - f(0) = 0$, alors que $f'(c)(1-0) = 1$ pour tout $c \in \,]0,1[$.
- **Dérivabilité sur $]a,b[$.** $f(x) = |x|$ sur $[-1,2]$ : $\frac{f(2) - f(-1)}{2-(-1)} = \frac{1}{3}$, mais $f'$ ne prend que les valeurs $-1$ et $1$.
- **Valeurs réelles pour l'égalité.** $f(t) = e^{it}$ sur $[0,2\pi]$ : $f(2\pi) - f(0) = 0$ et $|f'(c)| = 1$ pour tout $c$.
- **Un intervalle pour la forme lipschitzienne.** $f$ définie sur $\mathbb{R}^*$ par $f(x) = 0$ si $x < 0$ et $f(x) = 1$ si $x > 0$ : $f' = 0$ sur $\mathbb{R}^*$, mais $|f(1) - f(-1)| = 1 > 0 \cdot 2$.

## Démonstration

**EAF.** Posons $p = \dfrac{f(b) - f(a)}{b-a}$ (pente de la corde) et $\varphi(x) = f(x) - f(a) - p\,(x-a)$ pour $x \in [a,b]$. La fonction $\varphi$ est continue sur $[a,b]$, dérivable sur $]a,b[$, et $\varphi(a) = 0$, $\varphi(b) = f(b) - f(a) - p(b-a) = 0$. Le [[theoreme-de-rolle|théorème de Rolle]] donne $c \in \,]a,b[$ avec $\varphi'(c) = f'(c) - p = 0$, c'est-à-dire $f(b) - f(a) = f'(c)(b-a)$.

**IAF, forme encadrée.** Avec le $c$ précédent, $m \leq f'(c) \leq M$ ; on multiplie par $b - a > 0$.

**IAF, forme lipschitzienne.** Soit $x, y \in I$ avec $x < y$ (le cas $x = y$ est immédiat). Comme $I$ est un intervalle, $[x,y] \subset I$ ; $f$ est dérivable donc continue sur $[x,y]$. L'EAF donne $c \in \,]x,y[$ avec $|f(y) - f(x)| = |f'(c)|\,|y-x| \leq k\,|y-x|$.

## Exemples et contre-exemples

- **Le point $c$ dépend de $a$ et $b$.** Pour $f(x) = x^2$, $f(b) - f(a) = (b+a)(b-a)$, donc $c = \frac{a+b}{2}$. Pour $f(x) = x^3$ sur $[0,1]$, $3c^2 = 1$ donne $c = \frac{1}{\sqrt 3}$. En général, on ne connaît pas $c$ : on sait seulement qu'il existe dans $]a,b[$.
- **Inégalités classiques.** $|\sin x - \sin y| \leq |x - y|$ pour tous réels $x, y$ (car $|\cos| \leq 1$). Pour $x > 0$, l'EAF appliquée à $t \mapsto \ln(1+t)$ sur $[0,x]$ donne $\ln(1+x) = \frac{x}{1+c}$ avec $0 < c < x$, d'où
  $$
  \frac{x}{1+x} < \ln(1+x) < x .
  $$
- **Suites récurrentes.** Si $f$ envoie un intervalle fermé $I$ dans lui-même, est dérivable avec $|f'| \leq k < 1$ sur $I$, et admet un point fixe $\ell \in I$, alors la suite définie par $u_0 \in I$ et $u_{n+1} = f(u_n)$ vérifie $|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \leq k\,|u_n - \ell|$, donc $|u_n - \ell| \leq k^n |u_0 - \ell|$ et $u_n \to \ell$ ([[suites-recurrentes]]).
- **Fonction à dérivée nulle.** Si $f' = 0$ sur un intervalle $I$, $f$ est constante sur $I$ (IAF avec $k = 0$). Le contre-exemple sur $\mathbb{R}^*$ ci-dessus montre que « intervalle » est indispensable.

## Erreurs classiques

- **Traiter $c$ comme une constante.** Quand $x$ varie, le point $c_x \in \,]a,x[$ varie aussi, sans qu'on sache comment. On ne peut pas choisir $c$, ni supposer qu'il parcourt tout l'intervalle.
- **Oublier la continuité aux bornes**, ou demander inutilement la dérivabilité sur $[a,b]$ (ce qui exclut par exemple $x \mapsto \sqrt{x}$ sur $[0,1]$).
- **Appliquer l'égalité à une fonction à valeurs complexes ou vectorielles** : seule l'inégalité subsiste.
- **IAF sur une réunion d'intervalles**, par exemple pour conclure qu'une fonction de dérivée nulle sur $\mathbb{R}^*$ est constante.
- **Majorer $|f'|$ sur un mauvais ensemble** : la borne $k$ doit valoir sur tout l'intervalle contenant $x$ et $y$.

## À l'oral

- **Leçon 32 (nombre dérivé, fonction dérivée)** : l'EAF est l'outil qui démontre le lien entre signe de la dérivée et sens de variation, admis au lycée en première. Un développement : Rolle, puis EAF, puis « $f' \geq 0$ sur un intervalle implique $f$ croissante ». L'interprétation cinématique (vitesse moyenne et vitesse instantanée) donne une entrée concrète.
- **Leçon 29 (suites $u_{n+1} = f(u_n)$)** : l'IAF donne la convergence géométrique vers le point fixe et une estimation de l'erreur, utile pour un algorithme qui s'arrête à une précision donnée.
- **Leçon 39 (résolution approchée d'équations)** : majoration de l'erreur dans une méthode itérative. **Leçon 38 (calculs d'intégrales)** : l'IAF majore l'erreur de la méthode des rectangles pour une fonction de dérivée bornée.
- **Oral 1 bac+3** : énoncé précis des deux formes, preuve de l'EAF par Rolle (savoir justifier le choix de $\varphi$ par la corde), et le contre-exemple complexe.

## Pour aller plus loin

L'EAF est le cas $n = 0$ de la formule de Taylor-Lagrange ; la formule de Taylor avec reste intégral ([[taylor-reste-integral]]) donne, pour $f$ de classe $\mathcal{C}^1$, $f(b) - f(a) = \int_a^b f'(t)\,\mathrm{d}t$, d'où l'IAF même pour des fonctions à valeurs complexes.
