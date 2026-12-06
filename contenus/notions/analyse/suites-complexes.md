---
id: suites-complexes
titre: "Suites à valeurs complexes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]", "[[complexes-module-conjugue]]"]
ouvre_sur: []
voir_aussi: ["[[suites-extraites]]", "[[exponentielle-complexe]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une suite complexe est une application $\mathbb{N} \to \mathbb{C}$, notée $(z_n)_{n\in\mathbb{N}}$. Elle **converge** vers $\ell \in \mathbb{C}$ si
$$
\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\quad |z_n - \ell| \leq \varepsilon .
$$
C'est la définition réelle, où la valeur absolue est remplacée par le module. La suite est **bornée** si la suite réelle $(|z_n|)$ est majorée.

Ce qui ne passe pas aux complexes : $\mathbb{C}$ n'est pas ordonné (compatiblement avec ses opérations), donc on ne parle ni de suite complexe croissante, ni de majorant, ni de limite $+\infty$. On étudie à la place des suites **réelles** associées : $(|z_n|)$, $(\operatorname{Re} z_n)$, $(\operatorname{Im} z_n)$.

## Énoncé

1. $(z_n)$ converge vers $\ell$ si et seulement si $(\operatorname{Re} z_n)$ converge vers $\operatorname{Re} \ell$ et $(\operatorname{Im} z_n)$ converge vers $\operatorname{Im} \ell$.
2. Si $z_n \to \ell$, alors $\overline{z_n} \to \overline{\ell}$ et $|z_n| \to |\ell|$. Les opérations (somme, produit, quotient si la limite du dénominateur est non nulle) se comportent comme pour les suites réelles.
3. Pour $q \in \mathbb{C}$, la suite géométrique $(q^n)$ converge si et seulement si $|q| < 1$ (limite $0$) ou $q = 1$ (limite $1$).
4. Toute suite complexe bornée admet une suite extraite convergente (Bolzano-Weierstrass).

## Hypothèses à vérifier

- **La réciproque de $|z_n| \to |\ell|$ est fausse.** $z_n = (-1)^n$ vérifie $|z_n| = 1$ pour tout $n$, mais diverge. De même $z_n = e^{in}$.
- **Les arguments ne suivent pas.** $z_n = -1 + \frac{(-1)^n i}{n}$ ($n \geq 1$) converge vers $-1$, mais son argument principal (dans $]-\pi, \pi]$) est proche de $\pi$ pour $n$ pair et proche de $-\pi$ pour $n$ impair : il n'a pas de limite. On ne passe pas à la limite dans un argument sans précaution.
- **Dans le point 3, $|q| = 1$ avec $q \neq 1$ donne une suite divergente, bien que bornée** : voir la démonstration.

## Démonstration

**Point 1.** Pour tout $w \in \mathbb{C}$,
$$
|\operatorname{Re} w| \leq |w|, \qquad |\operatorname{Im} w| \leq |w|, \qquad |w| \leq |\operatorname{Re} w| + |\operatorname{Im} w| .
$$
Appliquées à $w = z_n - \ell$ : la première et la deuxième inégalité donnent le sens direct (si $|z_n - \ell| \leq \varepsilon$, alors $|\operatorname{Re} z_n - \operatorname{Re} \ell| \leq \varepsilon$, de même pour la partie imaginaire) ; la troisième donne la réciproque (si les deux écarts sont $\leq \varepsilon/2$ à partir d'un certain rang, $|z_n - \ell| \leq \varepsilon$).

**Point 2.** $|\overline{z_n} - \overline{\ell}| = |z_n - \ell|$ et $\big||z_n| - |\ell|\big| \leq |z_n - \ell|$ (inégalité triangulaire renversée, voir [[complexes-module-conjugue]]). Pour le produit, on écrit $z_n w_n - \ell \ell' = z_n (w_n - \ell') + \ell'(z_n - \ell)$ et on utilise qu'une suite convergente est bornée.

**Point 3.**
- Si $|q| < 1$ : $|q^n - 0| = |q|^n \to 0$ ([[limite-suite]]).
- Si $|q| > 1$ : $|q^n| = |q|^n \to +\infty$, la suite n'est pas bornée, donc diverge.
- Si $|q| = 1$ et $q \neq 1$ : supposons $q^n \to \ell$. Alors $q^{n+1} \to \ell$ (suite extraite) et $q^{n+1} = q \cdot q^n \to q\ell$, d'où $\ell = q\ell$, soit $\ell(1-q) = 0$ et $\ell = 0$. Mais $|q^n| = 1$ pour tout $n$, donc $|\ell| = 1$ : contradiction.
- Si $q = 1$, la suite est constante.

**Point 4.** Si $(z_n)$ est bornée, $(\operatorname{Re} z_n)$ l'est ; on en extrait $(\operatorname{Re} z_{\varphi(n)})$ convergente ([[suites-extraites]]). La suite réelle $(\operatorname{Im} z_{\varphi(n)})$ est bornée ; on en extrait $(\operatorname{Im} z_{\varphi(\psi(n))})$ convergente. La suite $(\operatorname{Re} z_{\varphi(\psi(n))})$, extraite d'une suite convergente, converge aussi ; par le point 1, $(z_{\varphi \circ \psi(n)})$ converge.

## Exemples et contre-exemples

- $z_n = \left(\frac{1+i}{2}\right)^n$ : $\left|\frac{1+i}{2}\right| = \frac{\sqrt{2}}{2} < 1$, donc $z_n \to 0$.
- $z_n = e^{in\theta}$ avec $\theta \notin 2\pi\mathbb{Z}$ : $q = e^{i\theta}$ est de module $1$ et différent de $1$, donc la suite diverge. En particulier les suites réelles $(\cos(n\theta))$ et $(\sin(n\theta))$ ne convergent pas toutes les deux.
- Pour $|q| < 1$, $\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1-q} \to \frac{1}{1-q}$. En prenant la partie réelle avec $q = \frac{e^{i\theta}}{2}$, on obtient la limite de $\sum_{k=0}^{n} \frac{\cos(k\theta)}{2^k}$ : c'est une technique de calcul classique.
- Suite arithmético-géométrique complexe $z_{n+1} = a z_n + b$ avec $a \notin \{0, 1\}$ : en posant $\omega = \frac{b}{1-a}$, on a $z_n - \omega = a^n (z_0 - \omega)$. Si $|a| < 1$, $z_n \to \omega$. Géométriquement, les points $M_n$ d'affixe $z_n$ s'obtiennent en itérant une similitude de centre $\Omega(\omega)$.

## Erreurs classiques

- Écrire des inégalités entre complexes ($z_n \leq z_{n+1}$, « $(z_n)$ est majorée par $1+i$ ») : elles n'ont pas de sens.
- Conclure que $(z_n)$ converge parce que $(|z_n|)$ converge.
- Croire qu'une suite géométrique de raison de module $1$ converge parce qu'elle est bornée.
- Passer à la limite dans l'argument : un argument n'est défini qu'à $2\pi$ près, et l'argument principal saute en $-\pi$ / $\pi$.
- Écrire « $z_n \to +\infty$ » pour une suite complexe : on écrit $|z_n| \to +\infty$.

## À l'oral

La convergence des suites complexes n'est pas au programme du lycée. En terminale, option mathématiques expertes, on rencontre des suites de points définies par une relation $z_{n+1} = a z_n + b$, qu'on étudie à travers des suites réelles (modules, distances).

- **Leçon 09** (écritures d'un nombre complexe) et **leçon 10** (complexes en géométrie) : les suites $z_{n+1} = a z_n + b$ illustrent l'itération d'une similitude ; le module donne la distance au centre, qui forme une suite géométrique réelle.
- **Leçon 28** (suites numériques, limites) : en recul, savoir que la définition de la limite s'étend en remplaçant la valeur absolue par le module, et que les théorèmes utilisant l'ordre (limite monotone, gendarmes) ne s'étendent pas tels quels.
- Le calcul de $\sum \cos(k\theta)/2^k$ par passage aux complexes est un bon exemple de « détour par $\mathbb{C}$ » pour l'échange avec le jury.

À l'oral 1 bac+3, attendre des questions sur l'équivalence avec les parties réelle et imaginaire, et sur la suite $(q^n)$ avec $|q| = 1$.

## Pour aller plus loin

- $\left(1 + \frac{z}{n}\right)^n \to e^z$ pour tout $z \in \mathbb{C}$ ([[exponentielle-complexe]]).
- La suite $(e^{in})$ n'a pas de limite, et l'on peut montrer que l'ensemble de ses valeurs d'adhérence est le cercle unité tout entier (densité de $\mathbb{Z} + 2\pi\mathbb{Z}$ dans $\mathbb{R}$).
