---
id: limite-fonction
titre: "Limite d'une fonction"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonctions-generalites]]", "[[limite-suite]]"]
ouvre_sur: ["[[caracterisation-sequentielle]]", "[[continuite]]", "[[relations-comparaison]]", "[[integrales-generalisees]]"]
voir_aussi: ["[[comparaison-gendarmes]]", "[[puissances-croissances-comparees]]", "[[operations-limites-suites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f : D \to \mathbb{R}$ avec $D \subset \mathbb{R}$, et $a$ un réel **adhérent** à $D$ (un point de $D$ ou une extrémité d'un intervalle contenu dans $D$ ; plus généralement, tout intervalle $[a - \delta, a + \delta]$ rencontre $D$).

- **Limite finie en un réel $a$.** $f$ admet $\ell \in \mathbb{R}$ pour limite en $a$ si
  $$
  \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\quad |x - a| \leq \delta \Rightarrow |f(x) - \ell| \leq \varepsilon .
  $$
- **Limite finie en $+\infty$** ($D$ non majoré) : $\forall \varepsilon > 0,\ \exists A \in \mathbb{R},\ \forall x \in D,\ x \geq A \Rightarrow |f(x) - \ell| \leq \varepsilon$.
- **Limite $+\infty$ en $a$** : $\forall M \in \mathbb{R},\ \exists \delta > 0,\ \forall x \in D,\ |x - a| \leq \delta \Rightarrow f(x) \geq M$. Les autres cas ($-\infty$, en $-\infty$…) s'écrivent de même.
- **Limites à gauche, à droite** : ce sont les limites des restrictions de $f$ à $D \cap\, ]-\infty, a[$ et à $D \cap\, ]a, +\infty[$.

On note alors $\lim_{x \to a} f(x) = \ell$ ou $f(x) \xrightarrow[x \to a]{} \ell$.

**Convention.** Avec cette définition (celle de la plupart des cours de classes préparatoires actuels), si $a \in D$ et si $f$ a une limite en $a$, cette limite est forcément $f(a)$ (prendre $x = a$). Certains cours de licence utilisent la limite « épointée », où l'on impose $x \neq a$. Il faut savoir laquelle on emploie ; à l'oral, on peut parler de la limite de $f$ en $a$ avec $x \neq a$ quand on veut exclure le point $a$.

## Énoncé

1. **Unicité.** Si $f$ admet une limite en $a$, elle est unique.
2. **Localement bornée.** Si $f$ admet une limite finie en $a$, $f$ est bornée sur $D \cap [a - \delta, a + \delta]$ pour un certain $\delta > 0$.
3. **Opérations.** Somme, produit, quotient (limite du dénominateur non nulle) se comportent comme pour les suites ([[operations-limites-suites]]). Les formes $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$ sont indéterminées : il faut transformer l'expression.
4. **Composition.** Si $f(D) \subset D'$, $\lim_{x \to a} f(x) = b$ et $\lim_{y \to b} g(y) = \ell$ (avec $g : D' \to \mathbb{R}$), alors $\lim_{x \to a} g(f(x)) = \ell$. Cas particulier, composée avec une suite : si $(u_n)$ est une suite d'éléments de $D$ qui tend vers $a$ et si $f(x) \to \ell$ quand $x \to a$, alors $f(u_n) \to \ell$ (même preuve, avec un rang $N$ à la place de $\delta$ ; la réciproque est la [[caracterisation-sequentielle]]).
5. **Comparaison.** Si $f \leq g$ au voisinage de $a$ et si les deux fonctions ont une limite en $a$, alors $\lim f \leq \lim g$. Théorème d'encadrement : si $g \leq f \leq h$ au voisinage de $a$ et si $g$ et $h$ ont la **même** limite finie $\ell$, alors $f$ a pour limite $\ell$ ([[comparaison-gendarmes]]).
6. **Limite monotone.** Si $f$ est croissante sur $]\alpha, \beta[$, elle admet en $\beta$ une limite à gauche finie si elle est majorée, égale à $+\infty$ sinon.

## Hypothèses à vérifier

- **Les inégalités strictes deviennent larges.** $f(x) = x$ vérifie $f(x) > 0$ sur $]0, 1]$, mais $\lim_{x \to 0} f(x) = 0$.
- **Même limite dans l'encadrement.** $-1 \leq \sin x \leq 1$ n'entraîne pas que $\sin$ ait une limite en $+\infty$ (elle n'en a pas).
- **Limites à gauche et à droite différentes.** La partie entière vérifie $\lfloor x \rfloor \to 0$ quand $x \to 1^-$ et $\lfloor x \rfloor \to 1$ quand $x \to 1^+$ : elle n'a pas de limite en $1$.
- **Composition et limite épointée.** Avec la limite épointée, le point 4 peut tomber en défaut : $f = 0$ et $g(y) = 0$ pour $y \neq 0$, $g(0) = 1$. On a $f(x) \to 0$ et $g(y) \to 0$ pour $y \to 0$, $y \neq 0$, mais $g \circ f = 1$. Avec la définition ci-dessus, $g$ n'a pas de limite en $0$ et le problème disparaît.
- **Majorée, dans la limite monotone.** $x \mapsto \tan x$ est croissante sur $\left]0, \frac{\pi}{2}\right[$ et non majorée : sa limite en $\frac{\pi}{2}^-$ est $+\infty$.

## Démonstration

**Unicité.** Supposons $\ell \neq \ell'$ deux limites finies et posons $\varepsilon = \frac{|\ell - \ell'|}{3} > 0$. Il existe $\delta, \delta' > 0$ associés. Comme $a$ est adhérent à $D$, il existe $x \in D$ avec $|x - a| \leq \min(\delta, \delta')$. Alors $|\ell - \ell'| \leq |\ell - f(x)| + |f(x) - \ell'| \leq 2\varepsilon < |\ell - \ell'|$ : contradiction. Les cas infinis sont analogues.

**Composition** (cas $a$, $b$, $\ell$ réels). Soit $\varepsilon > 0$. Il existe $\eta > 0$ tel que pour $y \in D'$, $|y - b| \leq \eta \Rightarrow |g(y) - \ell| \leq \varepsilon$. Pour ce $\eta$, il existe $\delta > 0$ tel que pour $x \in D$, $|x - a| \leq \delta \Rightarrow |f(x) - b| \leq \eta$. Pour un tel $x$, $f(x) \in D'$ et $|f(x) - b| \leq \eta$, donc $|g(f(x)) - \ell| \leq \varepsilon$.

**Encadrement** (cas $a$ réel, $\ell$ fini). Soit $\varepsilon > 0$ : pour $x$ assez proche de $a$, $\ell - \varepsilon \leq g(x) \leq f(x) \leq h(x) \leq \ell + \varepsilon$.

## Exemples et contre-exemples

- $\lim_{x \to 0} \frac{\sin x}{x} = 1$ et $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$ : ce sont des taux d'accroissement en $0$, qui tendent vers $\sin'(0) = 1$ et $\exp'(0) = 1$.
- $\lim_{x \to 0} x \sin\frac{1}{x} = 0$, car $\left|x \sin\frac{1}{x}\right| \leq |x|$.
- $x \mapsto \sin\frac{1}{x}$ n'a pas de limite en $0$ : voir [[caracterisation-sequentielle]].
- Forme $\infty - \infty$ : pour $x > 0$, $\sqrt{x^2 + x} - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1} \xrightarrow[x \to +\infty]{} \frac{1}{2}$.
- Croissances comparées : $\frac{e^x}{x^n} \to +\infty$ et $\frac{\ln x}{x} \to 0$ en $+\infty$ ([[puissances-croissances-comparees]]).
- $x \mapsto x \sin x$ n'est pas majorée sur $[0, +\infty[$ et n'a pourtant pas pour limite $+\infty$ : elle s'annule en chaque $k\pi$.

## Erreurs classiques

- Écrire $\lim f(x)$ dans un calcul avant de savoir que la limite existe. Le rapport du jury 2025 indique que c'est pénalisé.
- Traiter une forme indéterminée « à vue » : $\infty - \infty = 0$, $0 \times \infty = 0$, $1^\infty = 1$.
- Conserver une inégalité stricte par passage à la limite.
- Confondre « non majorée » et « tend vers $+\infty$ ».
- Affirmer qu'un polynôme de degré impair tend vers $+\infty$ en $+\infty$ : cela dépend du signe du coefficient dominant (remarque du jury bac+3 2026).
- Calculer $f(a)$ au lieu de la limite quand $f$ n'est pas continue en $a$, ou n'est pas définie en $a$.

## À l'oral

- **Leçon 30** (détermination de limites de fonctions réelles) : c'est le cœur. En terminale spécialité, les limites en l'infini et en un réel sont introduites (formalisées à partir de « pour $x$ assez grand » en $+\infty$), puis on étudie les opérations, la composition, les théorèmes de comparaison et les croissances comparées. Plan possible : I. Définitions et premiers exemples (fonctions de référence) ; II. Opérations et formes indéterminées ; III. Comparaison et encadrement ; IV. Techniques : factorisation du terme dominant, quantité conjuguée, taux d'accroissement, croissances comparées. Développement possible : $\lim_{x \to 0} \frac{\sin x}{x} = 1$ par l'encadrement géométrique $\sin x \leq x \leq \tan x$ sur $\left]0, \frac{\pi}{2}\right[$, ou $\frac{e^x}{x} \to +\infty$ à partir de $e^x \geq 1 + x$.
- **Leçon 32** (nombre dérivé) : le nombre dérivé est une limite de taux d'accroissement.
- **Leçon 33** (exponentielles) et **leçon 34** (logarithmes) : limites aux bornes et croissances comparées.

À l'oral 1 bac+3, le jury attend la définition quantifiée, la discussion de la convention ($x \neq a$ ou non) et la preuve d'unicité.

## Pour aller plus loin

- La définition se reformule avec des voisinages, ce qui unifie tous les cas (finis et infinis) et prépare la topologie.
- La caractérisation séquentielle ([[caracterisation-sequentielle]]) relie limites de fonctions et limites de suites ; elle sert surtout à prouver qu'une limite n'existe pas.
