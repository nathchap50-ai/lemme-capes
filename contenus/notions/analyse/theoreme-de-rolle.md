---
id: theoreme-de-rolle
titre: "Théorème de Rolle"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[extremum-local]]", "[[bornes-atteintes]]"]
ouvre_sur: ["[[accroissements-finis]]"]
voir_aussi: ["[[racines-multiplicite]]", "[[interpolation-lagrange]]", "[[fonctions-valeurs-complexes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $a < b$ deux réels et $f : [a,b] \to \mathbb{R}$ une fonction

- **continue** sur le segment $[a,b]$,
- **dérivable** sur l'intervalle ouvert $]a,b[$,
- telle que $f(a) = f(b)$.

Alors il existe $c \in \,]a,b[$ tel que $f'(c) = 0$.

Interprétation géométrique : la courbe de $f$ admet, en au moins un point d'abscisse strictement comprise entre $a$ et $b$, une tangente horizontale, donc parallèle à la corde joignant ses extrémités.

## Hypothèses à vérifier

- **Continuité aux bornes.** $f(x) = x$ sur $[0,1[$ et $f(1) = 0$ : $f$ est dérivable sur $]0,1[$, $f(0) = f(1) = 0$, mais $f' = 1$ sur $]0,1[$. Elle n'est pas continue en $1$.
- **Dérivabilité en tout point de $]a,b[$.** $f(x) = |x|$ sur $[-1,1]$ : continue, $f(-1) = f(1)$, mais $f'(x) = \pm 1$ partout où elle existe ; le seul point « candidat », $0$, est un point de non-dérivabilité.
- **$f(a) = f(b)$.** $x \mapsto x$ sur $[0,1]$ : dérivée constante égale à $1$.
- **Valeurs réelles.** $f(t) = e^{it}$ sur $[0, 2\pi]$ : $f(0) = f(2\pi) = 1$, mais $|f'(t)| = |ie^{it}| = 1$ ne s'annule jamais. La preuve utilise l'ordre de $\mathbb{R}$ (maximum, minimum), qui n'existe pas dans $\mathbb{C}$.
- **La dérivabilité aux bornes n'est pas demandée.** $f(x) = \sqrt{x(1-x)}$ sur $[0,1]$ est continue sur $[0,1]$, dérivable seulement sur $]0,1[$, avec $f(0) = f(1) = 0$ : le théorème s'applique, et $f'(1/2) = 0$.

Le point $c$ n'est pas unique en général : $\sin$ sur $[0, 4\pi]$ a une dérivée nulle en $\frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}, \frac{7\pi}{2}$.

## Démonstration

1. $f$ est continue sur le segment $[a,b]$, donc bornée et atteint ses bornes ([[bornes-atteintes]]) : il existe $x_m, x_M \in [a,b]$ avec $f(x_m) = m = \min f$ et $f(x_M) = M = \max f$.
2. Si $m = M$, $f$ est constante, et $f'(c) = 0$ pour tout $c \in \,]a,b[$.
3. Sinon $m < M$, donc l'un des deux est différent de $f(a)$. Supposons $M \neq f(a)$ (l'autre cas est symétrique, avec $m$). Comme $f(b) = f(a) \neq M$, le point $c = x_M$ n'est ni $a$ ni $b$ : $c \in \,]a,b[$.
4. $f$ est dérivable en $c$, intérieur à $[a,b]$, et y admet un maximum : par la condition nécessaire d'extremum ([[extremum-local]]), $f'(c) = 0$.

L'étape 3 est celle qu'on oublie : sans elle, le maximum pourrait être atteint en $a$, où l'on ne sait rien de la dérivée.

## Exemples et contre-exemples

- **Au plus une solution.** Si $f$ est dérivable sur un intervalle $I$ et $f'$ ne s'annule pas sur $I$, alors $f$ s'annule au plus une fois sur $I$ (deux zéros $x < y$ donneraient, par Rolle sur $[x,y]$, un zéro de $f'$). Ainsi $x^5 + x + 1 = 0$ a au plus une solution réelle car la dérivée $5x^4 + 1$ est strictement positive ; elle en a exactement une par le théorème des valeurs intermédiaires.
- **Rolle itéré.** Si $f$ est $n$ fois dérivable sur un intervalle $I$ et s'annule en $n+1$ points distincts de $I$, alors $f^{(n)}$ s'annule au moins une fois sur $I$ : entre deux zéros consécutifs, Rolle donne un zéro de $f'$, donc $f'$ a au moins $n$ zéros distincts, puis on recommence. C'est le cœur de la formule d'erreur de l'interpolation de Lagrange ([[interpolation-lagrange]]).
- **Polynômes.** Si $P \in \mathbb{R}[X]$ de degré $n \geq 2$ a $n$ racines réelles distinctes $x_1 < \dots < x_n$, Rolle sur chaque $[x_k, x_{k+1}]$ fournit $n-1$ racines distinctes de $P'$, qui en a au plus $n-1$ : $P'$ est scindé à racines simples sur $\mathbb{R}$ ([[racines-multiplicite]]).
- **Au plus deux solutions.** $g(x) = e^x - ax - b$ a une dérivée seconde $e^x > 0$ ; donc $g'$ s'annule au plus une fois et $g$ au plus deux fois : une droite coupe la courbe de l'exponentielle en au plus deux points.

## Erreurs classiques

- Énoncer Rolle avec « $f$ dérivable sur $]a,b[$ et $f(a) = f(b)$ » sans la continuité sur $[a,b]$ (premier contre-exemple ci-dessus).
- Conclure $c \in [a,b]$ au lieu de $c \in \,]a,b[$, ou affirmer l'unicité de $c$.
- Dans la preuve, supposer que le maximum est atteint à l'intérieur sans le justifier.
- Appliquer Rolle à une fonction à valeurs complexes ou vectorielles (voir [[fonctions-valeurs-complexes]]).
- Utiliser la réciproque : « $f'$ s'annule entre $a$ et $b$, donc $f(a) = f(b)$ » est faux ($x^2$ sur $[-1, 2]$).

## À l'oral

- Le théorème de Rolle est hors des programmes du lycée, mais il fonde des résultats qui y sont admis : le lien entre signe de la dérivée et sens de variation, via les [[accroissements-finis]]. Dans la **leçon 32 (nombre dérivé, fonction dérivée)**, un développement classique est « condition nécessaire d'extremum, Rolle, accroissements finis, signe de la dérivée et monotonie ».
- **Leçon 39 (résolution d'équations)** : Rolle donne le nombre maximal de solutions d'une équation, et le théorème des valeurs intermédiaires leur existence.
- **Oral 1 bac+3** : sois prête à énoncer avec les hypothèses minimales, démontrer, illustrer par un dessin (tangente horizontale) et donner un contre-exemple pour chaque hypothèse, y compris le cas complexe.

## Pour aller plus loin

Version sur un intervalle non borné : si $f$ est dérivable sur $]a, +\infty[$, continue en $a$ et $\lim_{+\infty} f = f(a)$, alors $f'$ s'annule sur $]a, +\infty[$. Si $f$ n'est pas constante, prendre $x_0$ avec $f(x_0) \neq f(a)$ et une valeur $y$ strictement entre $f(a)$ et $f(x_0)$ : le théorème des valeurs intermédiaires donne $x_1 \in \,]a, x_0[$ et $x_2 > x_0$ avec $f(x_1) = f(x_2) = y$, et on applique Rolle sur $[x_1, x_2]$.
