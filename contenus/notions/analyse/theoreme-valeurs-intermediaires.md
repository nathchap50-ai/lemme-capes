---
id: theoreme-valeurs-intermediaires
titre: "Théorème des valeurs intermédiaires"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[continuite]]", "[[borne-superieure]]"]
ouvre_sur: ["[[theoreme-bijection]]", "[[dichotomie]]"]
voir_aussi: ["[[bornes-atteintes]]", "[[suites-adjacentes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un intervalle de $\mathbb{R}$ et $f : I \to \mathbb{R}$ une fonction **continue** sur $I$. Soient $a, b \in I$ avec $a < b$. Pour tout réel $y$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a,b]$ tel que $f(c) = y$.

Forme équivalente : **l'image d'un intervalle par une fonction continue est un intervalle.**

Corollaire d'usage courant : si $f$ est continue sur $[a,b]$ et $f(a)f(b) < 0$, alors $f$ s'annule en au moins un point de $]a,b[$.

Version avec limites : si $f$ est continue sur $]a,b[$ (avec $-\infty \leq a < b \leq +\infty$), et si $f$ admet en $a$ et en $b$ des limites $\ell$ et $\ell'$ (finies ou infinies), alors tout réel strictement compris entre $\ell$ et $\ell'$ est atteint par $f$ sur $]a,b[$.

## Hypothèses à vérifier

- **Continuité sur tout le segment.** La partie entière $E$ sur $[0,1]$ : $E(0) = 0$, $E(1) = 1$, mais la valeur $\frac12$ n'est jamais prise. Une seule discontinuité suffit à tout casser.
- **Un intervalle.** $f(x) = \dfrac{x}{|x|}$ sur $[-1,0[\,\cup\,]0,1]$ est continue sur son ensemble de définition, vaut $-1$ et $1$, et ne prend jamais la valeur $0$. Même phénomène pour $x \mapsto \frac1x$ ou pour $\tan$ sur une réunion d'intervalles.
- **Des valeurs réelles.** $t \mapsto e^{it}$ est continue sur $[0,\pi]$, vaut $1$ en $0$ et $-1$ en $\pi$, mais ne s'annule jamais : $|e^{it}| = 1$. Le théorème repose sur l'ordre de $\mathbb{R}$.
- **Le théorème donne l'existence, pas l'unicité.** $x \mapsto \sin x$ sur $[-\pi/2, 5\pi/2]$ vaut $-1$ puis $1$ et s'annule trois fois. Pour l'unicité, il faut un argument de plus (stricte monotonie : voir [[theoreme-bijection]]).
- **La réciproque est fausse.** La fonction définie par $f(x) = \sin\frac1x$ si $x \neq 0$ et $f(0) = 0$ envoie tout intervalle sur un intervalle (tout intervalle non trivial contenant $0$ contient un $]0,\varepsilon[$ ou un $]-\varepsilon,0[$, sur lequel $f$ prend toutes les valeurs de $[-1,1]$) ; pourtant $f$ n'est pas continue en $0$ : avec $x_n = \frac{1}{\pi/2 + 2n\pi}$, $x_n \to 0$ et $f(x_n) = 1$.

## Démonstration

On peut supposer $f(a) \leq y \leq f(b)$ (sinon on remplace $f$ par $-f$ et $y$ par $-y$).

Soit $E = \{x \in [a,b] \mid f(x) \leq y\}$. $E$ contient $a$ et est majoré par $b$ : il admet une borne supérieure $c \in [a,b]$ ([[borne-superieure]]).

1. **$f(c) \leq y$.** Par la caractérisation séquentielle de la borne supérieure, il existe une suite $(x_n)$ d'éléments de $E$ qui converge vers $c$. Pour tout $n$, $f(x_n) \leq y$ ; par continuité de $f$ en $c$ ([[caracterisation-sequentielle]]), $f(x_n) \to f(c)$, donc $f(c) \leq y$ par passage à la limite dans l'inégalité large.
2. **$f(c) \geq y$.** Si $c = b$, $f(c) = f(b) \geq y$. Si $c < b$, tout $x \in \,]c,b]$ est hors de $E$, donc $f(x) > y$. En faisant tendre $x$ vers $c$ par la droite, la continuité donne $f(c) \geq y$.

Donc $f(c) = y$.

**Autre preuve (constructive) : la dichotomie.** Si $f(a) \leq y \leq f(b)$, on pose $a_0 = a$, $b_0 = b$, puis, $m$ désignant le milieu de $[a_n,b_n]$ : si $f(m) \leq y$, $a_{n+1} = m$ et $b_{n+1} = b_n$ ; sinon $a_{n+1} = a_n$ et $b_{n+1} = m$. Les suites $(a_n)$ et $(b_n)$ sont adjacentes ([[suites-adjacentes]]), $b_n - a_n = \frac{b-a}{2^n}$, et l'invariant $f(a_n) \leq y \leq f(b_n)$ se conserve à chaque étape. Leur limite commune $c$ vérifie $f(c) \leq y \leq f(c)$. Cette preuve fournit un algorithme d'approximation ([[dichotomie]]).

La forme « image d'un intervalle » s'en déduit : un intervalle est une partie $J$ de $\mathbb{R}$ telle que $u, v \in J$, $u < w < v$ entraînent $w \in J$ ; si $u = f(a)$ et $v = f(b)$, le théorème fournit $c$ entre $a$ et $b$, donc dans $I$, avec $f(c) = w$.

## Exemples et contre-exemples

- **Polynôme de degré impair.** Tout polynôme réel $P$ de degré impair admet une racine réelle : $P(x) = a_n x^n\big(1 + \varepsilon(x)\big)$ avec $\varepsilon(x) \to 0$ en $\pm\infty$ (mettre $a_n x^n$ en facteur), donc $P$ prend des valeurs de signes opposés en $-A$ et $A$ pour $A$ assez grand, puis on applique le théorème sur $[-A,A]$. Attention au signe de $a_n$ : si $a_n < 0$, $P$ tend vers $-\infty$ en $+\infty$.
- **Point fixe.** Si $f : [0,1] \to [0,1]$ est continue, $g(x) = f(x) - x$ vérifie $g(0) = f(0) \geq 0$ et $g(1) = f(1) - 1 \leq 0$ : $g$ s'annule, donc $f$ a un point fixe. Les inégalités sont larges : le point fixe peut être $0$ ou $1$.
- **Signe constant.** Une fonction continue sur un intervalle qui ne s'annule pas garde un signe constant. Typiquement : si $f$ est continue sur $\mathbb{R}$ et $f(x)^2 = 1$ pour tout $x$, alors $f$ est constante (égale à $1$ ou à $-1$).
- **Cordes universelles.** Si $f$ est continue sur $[0,1]$ et $f(0) = f(1)$, il existe $c \in [0,\frac12]$ tel que $f(c + \frac12) = f(c)$ : poser $g(x) = f(x+\frac12) - f(x)$ et remarquer que $g(0) + g(\frac12) = f(1) - f(0) = 0$.
- **Contre-exemple de signe identique.** $f(a)$ et $f(b)$ de même signe n'empêchent pas $f$ de s'annuler : $x \mapsto x^2 - \frac14$ sur $[-1,1]$ vaut $\frac34$ aux deux bornes et s'annule en $\pm\frac12$.

## Erreurs classiques

- **Annoncer l'unicité** d'une solution avec le seul théorème des valeurs intermédiaires. L'unicité demande la stricte monotonie (ou un autre argument).
- **Oublier de citer la continuité** ou l'appliquer à une fonction définie sur une réunion d'intervalles ($\frac1x$, $\tan$, $\ln|x|$).
- **Supposer qu'un polynôme de degré impair tend vers $+\infty$ en $+\infty$** : le rapport du jury de la session 2026 (bac+3) le relève sur l'assertion « tout polynôme de degré impair a une racine réelle ». Le signe du coefficient dominant compte.
- **Remplacer la démonstration par un exemple** : vérifier l'assertion sur $x^3$ ne prouve rien pour tous les polynômes de degré impair.
- **Utiliser la version avec limites sans la justifier** : il faut exhiber deux points $\alpha < \beta$ de $]a,b[$ où $f(\alpha) < y < f(\beta)$ (définition de la limite), puis appliquer le théorème sur $[\alpha,\beta]$.
- **Conclure « $f(a)f(b) > 0$ donc $f$ ne s'annule pas sur $[a,b]$ »** : c'est la réciproque du corollaire, et elle est fausse.

## À l'oral

**Bac+5.** Leçon 31 (théorème des valeurs intermédiaires) en premier lieu, puis leçons 39 (résolution d'équations exactes ou approchées : dichotomie), 29 (suites $u_{n+1} = f(u_n)$ : existence d'un point fixe) et 30 (limites de fonctions). En terminale (spécialité), le théorème est **admis**, avec le cas des fonctions continues strictement monotones ; le jury attend que tu saches pourtant le démontrer et situer la propriété de la borne supérieure. Un plan possible : I. Énoncé et interprétation graphique (avec les contre-exemples de la partie « Hypothèses ») ; II. Cas strictement monotone et équations $f(x) = k$ ; III. Approximation des solutions (dichotomie, algorithme en Python). Développements possibles : la preuve par dichotomie avec les suites adjacentes, ou le théorème des cordes universelles.

**Bac+3 (oral 1).** Comme notion mise en jeu, prévoir : l'énoncé exact, une preuve (borne supérieure ou dichotomie), le rôle de chaque hypothèse avec un contre-exemple, la distinction existence/unicité et la réciproque fausse.

## Pour aller plus loin

Le théorème de Darboux affirme que toute fonction **dérivée** (même discontinue) vérifie la propriété des valeurs intermédiaires. En topologie, le théorème exprime que l'image d'un connexe par une application continue est connexe, et que les connexes de $\mathbb{R}$ sont les intervalles.
