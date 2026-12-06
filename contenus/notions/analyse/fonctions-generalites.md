---
id: fonctions-generalites
titre: "Fonctions réelles : parité, périodicité, monotonie, bornes"
domaine: analyse
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]"]
ouvre_sur: ["[[limite-fonction]]", "[[convergence-simple-uniforme]]"]
voir_aussi: ["[[fonctions-trigonometriques]]", "[[fonctions-hyperboliques]]", "[[quantificateurs]]", "[[borne-superieure]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f : D \to \mathbb{R}$ une fonction définie sur une partie $D$ de $\mathbb{R}$. On distingue la fonction $f$ du nombre $f(x)$, sa valeur en $x$.

- **Parité.** On suppose $D$ **symétrique par rapport à $0$** : pour tout $x \in D$, $-x \in D$. La fonction $f$ est *paire* si $f(-x) = f(x)$ pour tout $x \in D$, *impaire* si $f(-x) = -f(x)$ pour tout $x \in D$. Dans un repère orthogonal, la courbe d'une fonction paire est symétrique par rapport à l'axe des ordonnées ; dans un repère quelconque, celle d'une fonction impaire est symétrique par rapport à l'origine.
- **Périodicité.** Soit $T > 0$. La fonction $f$ est *$T$-périodique* si, pour tout $x \in D$, $x + T \in D$, $x - T \in D$ et $f(x + T) = f(x)$.
- **Monotonie sur une partie $I \subset D$.** $f$ est *croissante* sur $I$ si pour tous $x, y \in I$, $x \leq y \Rightarrow f(x) \leq f(y)$ ; *strictement croissante* si $x < y \Rightarrow f(x) < f(y)$. De même pour décroissante.
- **Bornes.** $f$ est *majorée* sur $D$ s'il existe $M \in \mathbb{R}$ tel que pour tout $x \in D$, $f(x) \leq M$ ; *minorée* de même ; *bornée* si elle est majorée et minorée, ce qui équivaut à : il existe $M$ tel que $|f(x)| \leq M$ pour tout $x \in D$. $f$ admet un *maximum* s'il existe $x_0 \in D$ tel que $f(x) \leq f(x_0)$ pour tout $x \in D$.

L'ordre des quantificateurs compte : « $\exists M,\ \forall x,\ f(x) \leq M$ » définit une fonction majorée, alors que « $\forall x,\ \exists M,\ f(x) \leq M$ » est vrai pour toute fonction ([[quantificateurs]]).

## Énoncé

1. Si $f$ est impaire et $0 \in D$, alors $f(0) = 0$.
2. Toute fonction définie sur une partie $D$ symétrique s'écrit de manière unique comme somme d'une fonction paire et d'une fonction impaire.
3. Si $f$ est dérivable sur $\mathbb{R}$ et paire, alors $f'$ est impaire ; si $f$ est impaire, $f'$ est paire.
4. Si $f$ est continue sur $\mathbb{R}$ et paire, sa primitive qui s'annule en $0$, $F : x \mapsto \int_0^x f(t)\,dt$, est impaire ; les autres primitives $F + c$ ($c \neq 0$) ne le sont pas.
5. La composée de deux fonctions de même sens de variation est croissante ; de deux fonctions de sens contraires, décroissante. La somme de deux fonctions croissantes est croissante.

## Hypothèses à vérifier

- **Domaine symétrique.** $f : x \mapsto x^2$ sur $[-1, 2]$ n'est pas paire : $f(-2)$ n'est pas défini. Vérifier $f(-x) = f(x)$ « là où c'est défini » ne suffit pas.
- **Monotonie sur une réunion d'intervalles.** $f : x \mapsto -\frac{1}{x}$ est croissante sur $]-\infty, 0[$ et sur $]0, +\infty[$, mais pas sur $\mathbb{R}^*$ : $-1 < 1$ et $f(-1) = 1 > f(1) = -1$.
- **Produit de fonctions croissantes.** $x \mapsto x$ est croissante sur $\mathbb{R}$, mais $x \mapsto x^2$ ne l'est pas. Le produit de deux fonctions croissantes **positives** est croissant.
- **Somme de fonctions périodiques.** $f : x \mapsto \cos x + \cos(\sqrt{2}\,x)$ n'est pas périodique, bien que somme de deux fonctions périodiques (voir les exemples).
- **Borne et maximum.** $x \mapsto 1 - e^{-x}$ est bornée sur $[0, +\infty[$, de borne supérieure $1$, mais n'atteint pas $1$ : elle n'a pas de maximum ([[borne-superieure]]).

## Démonstration

**Point 1.** $f(0) = f(-0) = -f(0)$, donc $2f(0) = 0$.

**Point 2 (analyse-synthèse).** *Analyse* : si $f = p + i$ avec $p$ paire et $i$ impaire, alors $f(-x) = p(x) - i(x)$, d'où $p(x) = \frac{f(x) + f(-x)}{2}$ et $i(x) = \frac{f(x) - f(-x)}{2}$ : la décomposition, si elle existe, est unique. *Synthèse* : ces deux formules définissent une fonction paire et une fonction impaire de somme $f$.

**Point 3.** Pour $f$ paire, dérivons l'égalité $f(-x) = f(x)$, valable pour tout $x$ : la dérivée de $x \mapsto f(-x)$ est $x \mapsto -f'(-x)$ ([[operations-derivees]]), donc $-f'(-x) = f'(x)$. Même calcul si $f$ est impaire.

**Point 4.** Par le changement de variable $t = -u$ ([[changement-de-variable]]) :
$$
F(-x) = \int_0^{-x} f(t)\,dt = -\int_0^{x} f(-u)\,du = -\int_0^x f(u)\,du = -F(x).
$$
Si $F + c$ était impaire, le point 1 donnerait $F(0) + c = 0$, soit $c = 0$.

**Point 5.** Si $f$ et $g$ sont décroissantes et $x \leq y$, alors $g(x) \geq g(y)$, puis $f(g(x)) \leq f(g(y))$. Les autres cas sont analogues.

## Exemples et contre-exemples

- $\cos$ est paire et $2\pi$-périodique, $\sin$ est impaire et $2\pi$-périodique, $\tan$ est impaire et $\pi$-périodique ([[fonctions-trigonometriques]]).
- $\exp = \operatorname{ch} + \operatorname{sh}$ est la décomposition de $\exp$ en parties paire et impaire ([[fonctions-hyperboliques]]).
- $x \mapsto x - \lfloor x \rfloor$ est $1$-périodique.
- Une fonction constante est $T$-périodique pour tout $T > 0$ : elle n'a pas de plus petite période. L'indicatrice de $\mathbb{Q}$ admet tout rationnel strictement positif comme période, et pas de plus petite non plus.
- $f(x) = \cos x + \cos(\sqrt{2}\,x)$ n'est pas périodique. Si $T > 0$ était une période, on aurait $f(T) = f(0) = 2$, donc $\cos T = 1$ et $\cos(\sqrt{2}\,T) = 1$, soit $T = 2k\pi$ et $\sqrt{2}\,T = 2m\pi$ avec $k, m$ entiers et $k \geq 1$. Alors $\sqrt{2} = \frac{m}{k}$ serait rationnel : contradiction.

## Erreurs classiques

- Confondre la fonction $f$ et le nombre $f(x)$ (« la fonction $f(x)$ est croissante ») : le rapport du jury 2025 le relève encore.
- Conclure qu'une fonction est croissante sur $\mathbb{R}^*$ à partir d'un tableau de variations sur deux intervalles.
- Oublier de vérifier que le domaine est symétrique.
- Croire que toute fonction est paire ou impaire : $\exp$ n'est ni l'un ni l'autre. Pour le prouver, il suffit d'une valeur : $e^{-1} \neq e^{1}$ et $e^{-1} \neq -e^{1}$.
- Croire que toute primitive d'une fonction paire est impaire (vrai-faux 2026 bac+5, question 11).
- Écrire « $f$ est majorée par $x^2$ » pour une fonction majorée : un majorant ne dépend pas de $x$.
- Multiplier des inégalités sans vérifier la positivité.

## À l'oral

Ces notions traversent toute la scolarité : notion de fonction en troisième, fonctions de référence et variations en seconde (carré, inverse, cube, racine carrée, avec parité vue sur la courbe), $\cos$ et $\sin$ en première (parité, périodicité), lecture graphique tout au long du lycée.

- **Leçon 11** (trigonométrie) : parité et périodicité de $\cos$ et $\sin$, réduction de l'étude à $[0, \pi]$.
- **Leçon 32** (nombre dérivé, fonction dérivée) : parité de la dérivée, lien avec la symétrie de la courbe et des tangentes.
- **Leçon 37** (intégrales, primitives) : intégrale d'une fonction paire ou impaire sur $[-a, a]$, parité des primitives.
- **Leçon 42** (types de raisonnement) : l'analyse-synthèse de la décomposition paire + impaire, les contre-exemples ($-\frac{1}{x}$ sur $\mathbb{R}^*$) et la négation de « $f$ est majorée ».

À l'oral 1 bac+3, le jury attend des définitions quantifiées exactes, y compris la condition sur le domaine, et la distinction borne supérieure / maximum.

## Pour aller plus loin

- Une fonction continue et périodique sur $\mathbb{R}$ est bornée et atteint ses bornes (étude sur une période, [[bornes-atteintes]]).
- Les périodes d'une fonction, complétées par $0$ et leurs opposées, forment un sous-groupe de $(\mathbb{R}, +)$ ; un sous-groupe de $\mathbb{R}$ est soit de la forme $a\mathbb{Z}$, soit dense dans $\mathbb{R}$.
