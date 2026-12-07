---
id: theoreme-bijection
titre: "Théorème de la bijection continue"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-valeurs-intermediaires]]"]
ouvre_sur: ["[[derivee-reciproque]]", "[[fonction-logarithme]]"]
voir_aussi: ["[[fonctions-trigonometriques-reciproques]]", "[[limite-monotone-suites]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un intervalle de $\mathbb{R}$ (non réduit à un point) et $f : I \to \mathbb{R}$ une fonction **continue** et **strictement monotone** sur $I$. Alors :

1. $J = f(I)$ est un intervalle, dont les bornes sont les limites de $f$ aux bornes de $I$ ;
2. $f$ réalise une bijection de $I$ sur $J$ ;
3. sa réciproque $f^{-1} : J \to I$ est continue sur $J$ et strictement monotone, de même sens que $f$.

Si $f$ est strictement croissante, par exemple : $f([a,b]) = [f(a), f(b)]$, $f(\,]a,b[\,) = \,]\lim_a f, \lim_b f[$, $f([a,b[) = [f(a), \lim_b f[$. Pour $f$ strictement décroissante, les bornes s'échangent : $f([a,b]) = [f(b), f(a)]$.

**Corollaire (forme du lycée).** Si $f$ est continue et strictement monotone sur $[a,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a,b]$.

**Réciproque partielle.** Une fonction continue et **injective** sur un intervalle est strictement monotone. (Idée : sinon on trouve $x < y < z$ avec $f(y)$ hors de l'intervalle d'extrémités $f(x)$ et $f(z)$, et le [[theoreme-valeurs-intermediaires]] fournit deux antécédents d'une même valeur.) Sans continuité ou sans intervalle, c'est faux : voir la carte correspondante.

Dans un repère orthonormé, les courbes de $f$ et de $f^{-1}$ sont symétriques par rapport à la droite d'équation $y = x$.

## Hypothèses à vérifier

- **Continuité.** La fonction définie sur $[0,2]$ par $f(x) = x$ si $x \leq 1$ et $f(x) = x + 1$ si $x > 1$ est strictement croissante, mais $f([0,2]) = [0,1] \cup \,]2,3]$ : la valeur $\frac32$, comprise entre $f(0) = 0$ et $f(2) = 3$, n'est pas atteinte.
- **Stricte monotonie.** $x \mapsto x^2$ est continue sur $[-1,1]$ mais pas injective : $f(-1) = f(1)$.
- **Un intervalle, pour la monotonie.** $\tan$ est continue et croissante sur chaque intervalle $\left]-\frac{\pi}{2} + k\pi, \frac{\pi}{2} + k\pi\right[$, mais pas sur son ensemble de définition : $\tan 0 = \tan \pi$.
- **Un intervalle, pour la continuité de la réciproque.** Sur $D = [0,1] \cup \,]2,3]$, la fonction $g$ définie par $g(x) = x$ sur $[0,1]$ et $g(x) = x - 1$ sur $]2,3]$ est continue, strictement croissante, et réalise une bijection de $D$ sur $[0,2]$. Mais $g^{-1}(y) = y$ pour $y \leq 1$ et $g^{-1}(y) = y + 1$ pour $y > 1$ : $g^{-1}$ saute de $1$ à $2$ en $y = 1$.
- **La dérivabilité de la réciproque n'est pas donnée.** $x \mapsto x^3$ est une bijection continue de $\mathbb{R}$ sur $\mathbb{R}$, dérivable, mais sa réciproque $y \mapsto \sqrt[3]{y}$ n'est pas dérivable en $0$ (voir [[derivee-reciproque]]).

## Démonstration

On traite le cas $f$ strictement croissante (sinon, remplacer $f$ par $-f$).

**Bijection.** Si $x < x'$, alors $f(x) < f(x')$ : $f$ est injective, donc bijective de $I$ sur $J = f(I)$. Par le [[theoreme-valeurs-intermediaires]], $J$ est un intervalle. Ses bornes s'obtiennent par le théorème de la limite monotone : en une borne de $I$, $f$ croissante a une limite (finie ou infinie), égale à la borne correspondante de $J$ ; une borne de $I$ appartient à $I$ si et seulement si la borne correspondante de $J$ est atteinte.

**Monotonie de $f^{-1}$.** Soient $y < y'$ dans $J$, $x = f^{-1}(y)$, $x' = f^{-1}(y')$. Si l'on avait $x \geq x'$, la croissance de $f$ donnerait $y \geq y'$. Donc $x < x'$ : $f^{-1}$ est strictement croissante.

**Continuité de $f^{-1}$.** Soit $y_0 \in J$ et $x_0 = f^{-1}(y_0)$. Supposons d'abord $y_0$ intérieur à $J$ ; alors $x_0$ est intérieur à $I$ (si $x_0$ était une borne de $I$, $y_0 = f(x_0)$ serait une borne de $J$). Soit $\varepsilon > 0$ assez petit pour que $[x_0 - \varepsilon, x_0 + \varepsilon] \subset I$. On pose $y_1 = f(x_0 - \varepsilon)$ et $y_2 = f(x_0 + \varepsilon)$ ; on a $y_1 < y_0 < y_2$. Pour tout $y \in \,]y_1, y_2[$, la stricte croissance de $f^{-1}$ donne $x_0 - \varepsilon < f^{-1}(y) < x_0 + \varepsilon$. Avec $\eta = \min(y_0 - y_1, y_2 - y_0) > 0$, on a donc $|y - y_0| < \eta \Rightarrow |f^{-1}(y) - f^{-1}(y_0)| < \varepsilon$. Si $y_0$ est une borne de $J$ (appartenant à $J$), on fait le même raisonnement d'un seul côté.

Le point qui a servi : $f^{-1}$ est monotone **et** son image $I$ est un intervalle, ce qui est exactement ce qui manque dans le contre-exemple sur $[0,1] \cup \,]2,3]$.

## Exemples et contre-exemples

- **Racine carrée.** $x \mapsto x^2$ est continue strictement croissante sur $[0,+\infty[$, de limite $+\infty$ : bijection de $[0,+\infty[$ sur $[0,+\infty[$, de réciproque $\sqrt{\cdot}$, continue.
- **Logarithme.** $\exp$ est continue strictement croissante sur $\mathbb{R}$, de limites $0$ et $+\infty$ : bijection de $\mathbb{R}$ sur $]0,+\infty[$ ; sa réciproque est $\ln$ ([[fonction-logarithme]]).
- **Arc tangente.** $\tan$ restreinte à $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ est une bijection sur $\mathbb{R}$ ; sa réciproque est $\arctan$ ([[fonctions-trigonometriques-reciproques]]).
- **Unicité d'une solution.** $f(x) = x^5 + x$ est continue, strictement croissante sur $\mathbb{R}$ (somme de deux fonctions strictement croissantes), de limites $\mp\infty$ en $\mp\infty$ : pour tout réel $k$, l'équation $x^5 + x = k$ a une unique solution.
- **Image d'un intervalle ouvert.** $f(x) = \frac{x-1}{x+1}$ sur $[0,+\infty[$ : $f'(x) = \frac{2}{(x+1)^2} > 0$, $f(0) = -1$, $\lim_{+\infty} f = 1$, donc $f([0,+\infty[) = [-1, 1[$ ($1$ n'est pas atteint).

## Erreurs classiques

- **Oublier la continuité** et conclure à la surjectivité sur $[f(a),f(b)]$ à partir de la seule stricte monotonie.
- **Écrire $[f(a), f(b)]$ pour une fonction décroissante**, ou fermer un crochet en une borne où $f$ n'a qu'une limite.
- **Affirmer qu'une fonction est monotone sur une réunion d'intervalles** parce qu'elle l'est sur chacun ($\tan$, $x \mapsto \frac1x$, qui est décroissante sur $]-\infty,0[$ et sur $]0,+\infty[$ mais pas sur $\mathbb{R}^*$).
- **Confondre $f^{-1}$ et $\frac{1}{f}$** : pour $\exp$, la réciproque est $\ln$, pas $x \mapsto e^{-x}$.
- **Conclure à l'unicité avec le seul théorème des valeurs intermédiaires**, sans mentionner la stricte monotonie.

## À l'oral

**Bac+5.** Leçon 31 (théorème des valeurs intermédiaires) : la forme « $f(x) = k$ a une unique solution » est le corollaire étudié en terminale (spécialité), admis, avec la recherche d'approximations de la solution. Leçon 34 (fonctions logarithmes) : $\ln$ est introduit en terminale comme réciproque de $\exp$, justement grâce à ce corollaire. Leçon 39 (résolution d'équations) : existence et unicité, puis dichotomie ou balayage. Le tableau de variations, avec les limites aux bornes, est le support naturel de la rédaction attendue en classe. Développement possible : démonstration complète (bijection, monotonie et continuité de la réciproque), avec le contre-exemple sur $[0,1] \cup \,]2,3]$.

**Bac+3 (oral 1).** Attendus : énoncé complet en trois points, rôle de chaque hypothèse, preuve de la continuité de la réciproque, exemples ($\sqrt{\cdot}$, $\ln$, $\arctan$).

## Pour aller plus loin

Réciproque partielle : une fonction **continue et injective** sur un intervalle est strictement monotone. Idée de preuve : si $f$ n'était pas strictement monotone, il existerait $x < y$ et $x' < y'$ avec $f(x) < f(y)$ et $f(x') > f(y')$. La fonction $\varphi(t) = f\big((1-t)y + t y'\big) - f\big((1-t)x + t x'\big)$ est continue sur $[0,1]$, avec $\varphi(0) > 0 > \varphi(1)$ ; elle s'annule en un $t$, alors que $(1-t)x + tx' < (1-t)y + ty'$, ce qui contredit l'injectivité.
