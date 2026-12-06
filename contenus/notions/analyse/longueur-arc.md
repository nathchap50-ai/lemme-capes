---
id: longueur-arc
titre: "Longueur d'un arc de courbe"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[courbes-parametrees]]", "[[integrale-segment]]"]
ouvre_sur: []
voir_aussi: ["[[courbes-polaires]]", "[[perimetres-aires-volumes]]", "[[sommes-de-riemann]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $[a,b]$ un segment ($a < b$) et $\gamma : [a,b] \to \mathbb{R}^2$, $\gamma(t) = (x(t), y(t))$, un arc paramétré de **classe $C^1$**. Sa **longueur** est
$$
L(\gamma) = \int_a^b \|\gamma'(t)\|\,dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt.
$$
L'intégrande est continue sur $[a,b]$, donc l'intégrale existe ([[integrale-segment]]). Pour un arc $C^1$ par morceaux, on additionne les longueurs des morceaux.

L'**abscisse curviligne** d'origine $a$ est $s(t) = \displaystyle\int_a^t \|\gamma'(u)\|\,du$ : c'est la longueur de l'arc entre $\gamma(a)$ et $\gamma(t)$. Elle est de classe $C^1$ et $s'(t) = \|\gamma'(t)\|$ ([[theoreme-fondamental-analyse]]).

La longueur est celle de l'arc **paramétré** : un cercle parcouru deux fois a pour longueur $4\pi R$.

## Énoncé

**Cas particuliers.**
- Graphe d'une fonction $f$ de classe $C^1$ sur $[a,b]$ : $L = \displaystyle\int_a^b \sqrt{1 + f'(x)^2}\,dx$.
- Courbe d'équation polaire $\rho = \rho(\theta)$, $\rho$ de classe $C^1$ sur $[\alpha,\beta]$ : $L = \displaystyle\int_\alpha^\beta \sqrt{\rho(\theta)^2 + \rho'(\theta)^2}\,d\theta$.

**Invariance par changement de paramètre.** Si $\varphi : [c,d] \to [a,b]$ est une bijection de classe $C^1$, alors $L(\gamma \circ \varphi) = L(\gamma)$.

**Le segment est le plus court chemin.** $\|\gamma(b) - \gamma(a)\| \leq L(\gamma)$.

**Approximation polygonale.** Pour toute subdivision $a = t_0 < t_1 < \dots < t_n = b$, la ligne polygonale inscrite a une longueur $\sum_{i=1}^n \|\gamma(t_i) - \gamma(t_{i-1})\| \leq L(\gamma)$, et cette somme tend vers $L(\gamma)$ quand le pas $\max_i (t_i - t_{i-1})$ tend vers $0$.

## Hypothèses à vérifier

- **Régularité $C^1$.** La fonction $g(x) = x\sin\frac1x$, $g(0) = 0$, est continue sur $[0,1]$ et $C^1$ sur $]0,1]$, mais son graphe est de longueur infinie. Pour $k \geq 1$, entre les zéros consécutifs $\frac{1}{(k+1)\pi}$ et $\frac{1}{k\pi}$ se trouve $x_k = \frac{1}{(k+\frac12)\pi}$, où $|g(x_k)| = x_k$ ; sur cet intervalle, le graphe s'écarte de l'axe de $x_k$ puis y revient, donc la longueur de cet arc est au moins $2x_k$, et $\sum_k 2x_k$ diverge comme la série harmonique. De même, le flocon de Koch est une courbe bornée, limite de polygones de périmètres $3\ell\left(\frac43\right)^n \to +\infty$ : il ne se paramètre pas par un arc $C^1$.
- **Racine carrée d'un carré.** $\sqrt{u^2} = |u|$. Pour la cardioïde, $\sqrt{\rho^2+\rho'^2} = 2a\left|\cos\frac\theta2\right|$ et non $2a\cos\frac\theta2$ sur $[0,2\pi]$.
- **Un seul parcours.** Pour $\rho = \cos\theta$ sur $[0, 2\pi]$, la formule donne $\int_0^{2\pi} 1\,d\theta = 2\pi$, le double du périmètre $\pi$ du cercle de rayon $\frac12$, parcouru deux fois.

## Démonstration

**Cas particuliers.** Pour un graphe, $\gamma(x) = (x, f(x))$ et $\gamma'(x) = (1, f'(x))$. En polaires, $\|\gamma'(\theta)\|^2 = \rho^2 + \rho'^2$ ([[courbes-polaires]]).

**Invariance.** $(\gamma\circ\varphi)'(u) = \varphi'(u)\,\gamma'(\varphi(u))$. Une bijection continue d'un segment sur un segment est strictement monotone. Si $\varphi$ est croissante, $|\varphi'| = \varphi'$ et le [[changement-de-variable]] $t = \varphi(u)$ donne
$$
\int_c^d \|\gamma'(\varphi(u))\|\,\varphi'(u)\,du = \int_{\varphi(c)}^{\varphi(d)} \|\gamma'(t)\|\,dt = \int_a^b \|\gamma'(t)\|\,dt.
$$
Si $\varphi$ est décroissante, $|\varphi'| = -\varphi'$, $\varphi(c) = b$, $\varphi(d) = a$, et le signe se compense.

**Plus court chemin.** Soit $w = \gamma(b) - \gamma(a) = \int_a^b \gamma'(t)\,dt$ (intégrale coordonnée par coordonnée). Si $w = 0$, c'est clair. Sinon, par linéarité de l'intégrale et l'inégalité de [[cauchy-schwarz|Cauchy-Schwarz]],
$$
\|w\|^2 = \Big\langle w, \int_a^b \gamma'(t)\,dt \Big\rangle = \int_a^b \langle w, \gamma'(t)\rangle\,dt \leq \|w\|\int_a^b \|\gamma'(t)\|\,dt,
$$
et on divise par $\|w\| > 0$.

**Approximation polygonale (esquisse).** L'inégalité vient du point précédent appliqué sur chaque $[t_{i-1}, t_i]$. Pour la convergence, $\gamma'$ est uniformément continue sur $[a,b]$ ([[continuite-uniforme]]) : si le pas est assez petit, $\|\gamma'(u) - \gamma'(t_i)\| \leq \varepsilon$ sur $[t_{i-1},t_i]$, d'où $\big|\|\gamma(t_i) - \gamma(t_{i-1})\| - (t_i - t_{i-1})\|\gamma'(t_i)\|\big| \leq \varepsilon(t_i - t_{i-1})$. La longueur polygonale diffère donc d'au plus $\varepsilon(b-a)$ d'une somme de Riemann de $\|\gamma'\|$, qui tend vers $L(\gamma)$ ([[sommes-de-riemann]]).

## Exemples et contre-exemples

- **Cercle.** $\gamma(t) = (R\cos t, R\sin t)$, $t \in [0,2\pi]$ : $\|\gamma'(t)\| = R$, $L = 2\pi R$.
- **Arche de cycloïde.** $x = R(t - \sin t)$, $y = R(1 - \cos t)$, $t \in [0,2\pi]$. $x'^2 + y'^2 = R^2\big((1-\cos t)^2 + \sin^2 t\big) = 2R^2(1 - \cos t) = 4R^2\sin^2\frac t2$, et $\sin\frac t2 \geq 0$ sur $[0,2\pi]$, donc $L = \int_0^{2\pi} 2R\sin\frac t2\,dt = 8R$.
- **Cardioïde.** $\rho = a(1+\cos\theta)$, $a > 0$, $\theta \in [0,2\pi]$. $\rho^2 + \rho'^2 = a^2(2 + 2\cos\theta) = 4a^2\cos^2\frac\theta2$. Par symétrie, $L = 2\int_0^\pi 2a\cos\frac\theta2\,d\theta = 2\left[4a\sin\frac\theta2\right]_0^\pi = 8a$.
- **Chaînette.** Graphe de $\mathrm{ch}$ sur $[0,X]$ : $\sqrt{1 + \mathrm{sh}^2 x} = \mathrm{ch}\,x$, donc $L = \mathrm{sh}\,X$ ([[fonctions-hyperboliques]]).
- **Parabole.** Graphe de $x \mapsto \frac{x^2}2$ sur $[0,1]$ : $L = \int_0^1 \sqrt{1+x^2}\,dx = \frac12\left(\sqrt2 + \ln(1+\sqrt2)\right) \approx 1{,}148$ (une primitive est $\frac12\big(x\sqrt{1+x^2} + \ln(x + \sqrt{1+x^2})\big)$, ce qui se vérifie en dérivant).

## Erreurs classiques

- **Écrire $\sqrt{\cos^2 u} = \cos u$** sans regarder le signe : sur la cardioïde, on trouve alors une longueur nulle.
- **Oublier $\rho'$ en polaires** et calculer $\int \rho\,d\theta$ ; ou confondre avec l'aire $\frac12\int\rho^2\,d\theta$.
- **Parcourir la courbe plusieurs fois** (intervalle de paramètre trop grand) ; il faut d'abord réduire l'intervalle comme pour le tracé.
- **Pour un graphe, écrire $\int \sqrt{1 + f(x)^2}\,dx$ ou $\int f(x)\,dx$** : la longueur dépend de $f'$, pas de $f$.
- **Appliquer la formule à une courbe qui n'est pas $C^1$ par morceaux**, ou croire que toute courbe bornée a une longueur finie.

## À l'oral

- **Bac+5.** La longueur d'une courbe n'est pas au programme du lycée, mais le périmètre du cercle et l'approximation de $\pi$ par des polygones inscrits (Archimède) se prêtent à la **leçon 43** (approche historique) et à la **leçon 41** (problèmes et algorithmes : calculer en Python la longueur d'une ligne polygonale inscrite dans un quart de cercle). Le flocon de Koch, de périmètre infini et d'aire finie, illustre les suites géométriques (**leçon 28**) et la **leçon 17** (périmètres, aires, volumes). L'intégrale $\int\sqrt{1+f'^2}$ est rarement calculable : c'est un bon support pour la **leçon 38** (calculs approchés d'intégrales), par exemple pour le périmètre d'une ellipse.
- **Oral 1 bac+3** : on attend la définition, les formules pour un graphe et en polaires, l'inégalité « corde $\leq$ arc » avec sa preuve, et un calcul complet (cycloïde ou cardioïde) où la valeur absolue est traitée.

## Pour aller plus loin

On peut définir la longueur d'un arc seulement continu comme la borne supérieure des longueurs des lignes polygonales inscrites ; elle peut être infinie. Pour un arc $C^1$, cette borne supérieure coïncide avec $\int_a^b\|\gamma'\|$, ce qui justifie la définition. Un arc $C^1$ régulier peut toujours être reparamétré par son abscisse curviligne, pour lequel $\|\gamma'\| = 1$.
