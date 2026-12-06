---
id: suites-arithmetico-geometriques
titre: "Suites arithmético-géométriques"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[suites-arithmetiques-geometriques]]"]
ouvre_sur: []
voir_aussi: ["[[suites-recurrentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une suite réelle $(u_n)_{n\in\mathbb{N}}$ est **arithmético-géométrique** s'il existe deux réels $a$ et $b$ tels que pour tout $n\in\mathbb{N}$,
$$
u_{n+1} = a\,u_n + b.
$$
Si $a = 1$, la suite est arithmétique de raison $b$ ; si $b = 0$, elle est géométrique de raison $a$. Le cas intéressant est $a \neq 1$.

## Énoncé

Soient $a \neq 1$ et $b$ deux réels, et $(u_n)$ définie par $u_0$ et $u_{n+1} = a u_n + b$.

1. Le réel $\ell = \dfrac{b}{1-a}$ est l'unique solution de l'équation $x = ax + b$ (point fixe de $f : x \mapsto ax + b$).
2. La suite $(v_n)$ définie par $v_n = u_n - \ell$ est géométrique de raison $a$.
3. Pour tout $n \in \mathbb{N}$, $u_n = a^n\,(u_0 - \ell) + \ell$. Si la suite commence au rang $1$, $u_n = a^{n-1}(u_1 - \ell) + \ell$ pour $n \geq 1$.
4. Limite :
   - si $|a| < 1$, $(u_n)$ converge vers $\ell$, quel que soit $u_0$ ;
   - si $u_0 = \ell$, la suite est constante égale à $\ell$ ;
   - si $a > 1$ et $u_0 \neq \ell$, $(u_n)$ tend vers $+\infty$ si $u_0 > \ell$, vers $-\infty$ si $u_0 < \ell$ ;
   - si $a \leq -1$ et $u_0 \neq \ell$, $(u_n)$ n'a pas de limite.

## Hypothèses à vérifier

- **$a \neq 1$.** Pour $a = 1$ et $b \neq 0$, l'équation $x = x + b$ n'a pas de solution : il n'y a pas de point fixe, la suite est arithmétique.
- **Le point fixe n'est pas forcément la limite.** Avec $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, le point fixe est $\ell = -1$, mais $u_n = 2^{n+1} - 1 \to +\infty$. Passer à la limite dans $u_{n+1} = a u_n + b$ suppose d'avoir établi la convergence.
- **Le rang initial.** Si la suite est définie à partir de $u_1$, l'exposant est $n-1$ : c'est une source d'erreurs relevée par le jury bac+3 2026.
- **Prouver que $(v_n)$ est géométrique pour tout $n$.** Calculer $v_0$, $v_1$, $v_2$ et constater des quotients égaux ne démontre rien.

## Démonstration

**1.** $x = ax + b \iff (1-a)x = b \iff x = \frac{b}{1-a}$, car $1 - a \neq 0$.

**2.** Pour tout $n$, en utilisant $\ell = a\ell + b$ :
$$
v_{n+1} = u_{n+1} - \ell = (a u_n + b) - (a\ell + b) = a\,(u_n - \ell) = a\,v_n.
$$

**3.** D'après [[suites-arithmetiques-geometriques]], $v_n = a^n v_0$, d'où $u_n = v_n + \ell = a^n(u_0 - \ell) + \ell$.

**4.** On applique la limite de $(a^n)$ : si $|a| < 1$, $a^n \to 0$ donc $u_n \to \ell$ ([[operations-limites-suites]]). Si $a > 1$, $a^n \to +\infty$ et le signe de $u_0 - \ell$ donne celui de la limite. Si $a \leq -1$ et $u_0 \neq \ell$, une limite de $(u_n)$ en donnerait une à $a^n = \frac{u_n - \ell}{u_0 - \ell}$, ce qui est exclu.

## Exemples et contre-exemples

- **Dés « tous à 6 ».** $p_1 = \frac16$ et $p_{n+1} = \frac56 p_n + \frac16$ pour $n \geq 1$. Point fixe : $\ell = \frac{1/6}{1 - 5/6} = 1$. La suite $(p_n - 1)$ est géométrique de raison $\frac56$ et de premier terme $p_1 - 1 = -\frac56$, donc $p_n = 1 - \left(\frac56\right)^n$ pour $n \geq 1$, et $p_n \to 1$.
- **Population avec apport constant.** $u_0 = 1000$ et $u_{n+1} = 0{,}8\,u_n + 300$ : $\ell = \frac{300}{0{,}2} = 1500$ et $u_n = 1500 - 500 \times 0{,}8^n$, croissante, de limite $1500$.
- **Raison négative.** $u_{n+1} = -\frac12 u_n + 3$ : $\ell = \frac{3}{3/2} = 2$ et $u_n = 2 + (u_0 - 2)\left(-\frac12\right)^n$. Si $u_0 \neq 2$, les termes sont alternativement au-dessus et au-dessous de $2$ et la suite converge vers $2$ sans être monotone.
- **Divergence.** $u_0 = 1$, $u_{n+1} = 2u_n + 1$ : $u_n = 2^{n+1} - 1 \to +\infty$, alors que le point fixe vaut $-1$.

## Erreurs classiques

- Méthode non maîtrisée : le rapport du jury bac+3 2026 (épreuve 1, exercice 4) le note alors qu'elle est explicitement au programme du concours.
- Exposant erroné quand la suite commence au rang $1$ ; confusion entre $u_0 - \ell$ et $u_0$ dans la formule.
- Écrire « $\ell = a\ell + b$ donc $\lim u_n = \ell$ » sans avoir prouvé la convergence. Le sujet bac+3 2026 (épreuve 2) propose justement d'analyser une réponse de ce type, où une suite croissante non majorée est déclarée convergente vers un point fixe négatif alors que tous ses termes sont positifs.
- Affirmer que la suite est monotone : c'est faux dès que $a < 0$ et $u_0 \neq \ell$.

## À l'oral

- **Bac+5.** Leçon 29 (suites $u_{n+1} = f(u_n)$) : le cas affine est le premier exemple complet, avec la représentation graphique en « escalier » ($0 < a < 1$) ou en « escargot » ($-1 < a < 0$) autour du point fixe. Leçon 40 (modèles d'évolution) : population, médicament, remboursement d'emprunt. Leçon 28 et 41 (recherche d'un seuil par algorithme). Niveau : première et terminale ; au lycée l'étude est guidée (la suite auxiliaire $v_n = u_n - \ell$ est donnée par l'énoncé), et c'est en terminale qu'on conclut sur la limite. Un développement possible : la démonstration générale (points 1 à 4) suivie de l'interprétation graphique.
- **Bac+3, notion mise en jeu.** Énoncer la méthode, justifier l'unicité du point fixe, discuter la limite selon $a$ et $u_0$, et donner le contre-exemple $u_{n+1} = 2u_n + 1$.

## Pour aller plus loin

La méthode du point fixe se généralise : pour $u_{n+1} = f(u_n)$ avec $f$ continue, une limite finie est nécessairement un point fixe de $f$ ([[suites-recurrentes]]). La somme $\sum_{k=0}^{n} u_k = (n+1)\ell + (u_0 - \ell)\frac{1 - a^{n+1}}{1-a}$ s'obtient avec la somme géométrique.
