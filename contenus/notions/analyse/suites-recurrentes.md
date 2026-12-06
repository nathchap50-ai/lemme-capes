---
id: suites-recurrentes
titre: "Suites définies par une relation u(n+1) = f(u(n))"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-monotone-suites]]", "[[continuite]]"]
ouvre_sur: []
voir_aussi: ["[[suites-extraites]]", "[[accroissements-finis]]", "[[methode-de-newton]]", "[[algorithmes-suites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle de $\mathbb{R}$ et $f : I \to \mathbb{R}$. On dit que $I$ est **stable** par $f$ si $f(I) \subset I$. Dans ce cas, pour tout $u_0 \in I$, la relation
$$
u_{n+1} = f(u_n) \qquad (n \in \mathbb{N})
$$
définit une unique suite $(u_n)_{n\in\mathbb{N}}$ à valeurs dans $I$ (récurrence immédiate). Un réel $\ell \in I$ tel que $f(\ell) = \ell$ est un **point fixe** de $f$.

## Énoncé

1. **Limite et point fixe.** Si $(u_n)$ converge vers un réel $\ell \in I$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$.
2. **$f$ croissante sur $I$.** La suite $(u_n)$ est monotone : croissante si $u_1 \geq u_0$, décroissante si $u_1 \leq u_0$.
3. **$f$ décroissante sur $I$.** Les suites $(u_{2n})$ et $(u_{2n+1})$ sont monotones, de sens contraires.
4. **Contraction.** Si $f(I) \subset I$, s'il existe $k \in [0, 1[$ tel que $|f(x) - f(y)| \leq k|x - y|$ pour tous $x, y \in I$, et si $\ell \in I$ est un point fixe de $f$, alors pour tout $n$, $|u_n - \ell| \leq k^n |u_0 - \ell|$ ; en particulier $u_n \to \ell$.

Si $f$ est dérivable sur $I$ avec $|f'| \leq k$, l'inégalité des accroissements finis ([[accroissements-finis]]) fournit l'hypothèse du point 4.

## Hypothèses à vérifier

- **Stabilité de $I$.** Avec $f = \ln$ sur $]0, +\infty[$ et $u_0 = 2$ : $u_1 = \ln 2 \approx 0{,}69$, puis $u_2 = \ln(\ln 2) < 0$, et $u_3$ n'est pas défini.
- **Convergence avant le passage à la limite.** Pour $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, le seul point fixe est $-1$, mais $u_n + 1 = 2^n(u_0 + 1) = 2^{n+1}$, donc $u_n \to +\infty$.
- **Continuité en $\ell$.** Sur $I = [0, 1]$, soit $f(0) = 1$ et $f(x) = \frac{x}{2}$ pour $x \in\, ]0, 1]$. Alors $f(I) \subset I$, et pour $u_0 = 1$, $u_n = \frac{1}{2^n} \to 0$, mais $f(0) = 1 \neq 0$ : $f$ n'a même aucun point fixe.
- **$\ell \in I$.** Avec $f(x) = \frac{x}{2}$ sur $I = ]0, 1]$, la suite tend vers $0 \notin I$ et $f$ n'a pas de point fixe dans $I$.
- **Monotonie de $f$ ≠ monotonie de $(u_n)$.** $f(x) = \frac{x}{2}$ est croissante, mais $(u_n)$ est décroissante pour $u_0 = 1$. $f(x) = -x$ est strictement décroissante, mais $u_n = (-1)^n$ n'est pas monotone.
- **$k < 1$ dans le point 4.** $f(x) = -x$ vérifie l'inégalité avec $k = 1$, a pour point fixe $0$, et $u_n = (-1)^n u_0$ diverge si $u_0 \neq 0$.

## Démonstration

**Point 1.** La suite $(u_{n+1})$ est extraite de $(u_n)$, donc tend vers $\ell$. Comme $u_n \to \ell$ et $f$ est continue en $\ell$, $f(u_n) \to f(\ell)$ ([[caracterisation-sequentielle]]). Or $u_{n+1} = f(u_n)$ : par unicité de la limite, $f(\ell) = \ell$.

**Point 2.** Supposons $u_1 \geq u_0$ et montrons par récurrence la propriété $H_n$ : « $u_{n+1} \geq u_n$ ». $H_0$ est l'hypothèse. Si $H_n$ est vraie pour un entier $n$, la croissance de $f$ donne $f(u_{n+1}) \geq f(u_n)$, c'est-à-dire $u_{n+2} \geq u_{n+1}$. Le cas $u_1 \leq u_0$ est symétrique.

**Point 3.** La composée $g = f \circ f$ est croissante sur $I$ (deux renversements de l'ordre) et $I$ est stable par $g$. Comme $u_{2n+2} = g(u_{2n})$, le point 2 appliqué à $g$ montre que $(u_{2n})$ est monotone. Si par exemple $(u_{2n})$ est croissante, alors $u_{2n+3} = f(u_{2n+2}) \leq f(u_{2n}) = u_{2n+1}$ : $(u_{2n+1})$ est décroissante.

**Point 4.** Pour tout $n$, $|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \leq k |u_n - \ell|$, d'où par récurrence $|u_n - \ell| \leq k^n |u_0 - \ell|$, et $k^n \to 0$ car $0 \leq k < 1$.

## Exemples et contre-exemples

- $u_0 = 0$, $u_{n+1} = \sqrt{2 + u_n}$. L'intervalle $[0, 2]$ est stable par $f : x \mapsto \sqrt{2+x}$ (car $f([0,2]) = [\sqrt{2}, 2]$), $f$ est croissante et $u_1 = \sqrt{2} \geq u_0$ : la suite est croissante, majorée par $2$, donc converge ([[limite-monotone-suites]]) vers $\ell \in [0, 2]$. Par continuité de $f$, $\ell = \sqrt{2 + \ell}$, soit $\ell^2 - \ell - 2 = 0$ avec $\ell \geq 0$ : $\ell = 2$.
- $u_0 = 0$, $u_{n+1} = \cos u_n$. L'intervalle $[0, 1]$ est stable ($\cos([0,1]) = [\cos 1, 1]$), $|\cos'| = |\sin| \leq \sin 1 < 1$ sur $[0, 1]$ : la suite converge vers l'unique solution $\alpha \approx 0{,}739$ de $\cos x = x$ dans $[0, 1]$, avec $|u_n - \alpha| \leq (\sin 1)^n$. Ici $\cos$ est décroissante sur $[0, 1]$ : les termes de rangs pairs et impairs encadrent $\alpha$.
- Méthode de Héron : $u_0 = 2$, $u_{n+1} = \frac{1}{2}\left(u_n + \frac{2}{u_n}\right)$. On vérifie $u_{n+1} - \sqrt{2} = \frac{(u_n - \sqrt{2})^2}{2u_n}$ : la suite est minorée par $\sqrt{2}$ à partir du rang $1$, décroissante, et l'erreur est élevée au carré à chaque étape ([[methode-de-newton]]).
- $u_{n+1} = 2u_n + 1$ : point fixe $-1$, mais la suite diverge dès que $u_0 \neq -1$.

## Erreurs classiques

- **Passer à la limite dans $u_{n+1} = f(u_n)$ avant d'avoir prouvé la convergence.** Le rapport du jury bac+3 2026 (écrit 2, exercice 3) relève exactement cette faute : une suite croissante déclarée convergente sans majoration, puis une « limite » négative pour une suite positive.
- Déduire de « $f$ décroissante » que $(u_n)$ est décroissante (vrai-faux 2025, question 12).
- Oublier de vérifier la stabilité de $I$, donc que la suite est bien définie.
- Invoquer la continuité « en général » sans la placer en la limite $\ell$, ou oublier de vérifier $\ell \in I$.
- Mal rédiger la récurrence : « on suppose $H_n$ vraie pour tout $n$ » au lieu de « pour un entier $n$ fixé » (relevé par le jury en 2026).
- Quand $f$ a plusieurs points fixes, ne pas dire lequel est la limite (utiliser la monotonie, un encadrement ou le signe de $u_0 - \ell$).

## À l'oral

- **Leçon 29** (suites $u_{n+1} = f(u_n)$) : c'est le cœur de la leçon. En terminale spécialité, le programme traite l'image d'une suite convergente par une fonction continue et l'étude de suites $u_{n+1} = f(u_n)$ ; le point 1 y est utilisé pour identifier la limite. Plan possible : I. Définition, intervalle stable, représentation graphique en escalier ou en toile d'araignée ; II. Monotonie et convergence ; III. Vitesse de convergence et calcul approché. Développement possible : l'étude complète de $u_{n+1} = \cos u_n$ avec l'inégalité des accroissements finis et un seuil d'approximation, ou la convergence quadratique de Héron.
- **Leçon 39** (résolution approchée d'équations) : méthode du point fixe, comparée à la dichotomie et à la méthode de Newton.
- **Leçon 41** (problèmes et algorithmes) : algorithme de seuil, programme Python calculant $u_n$ ([[algorithmes-suites]]).
- **Leçon 28** : la suite $u_{n+1} = 2u_n + 1$ est un bon contre-exemple pour illustrer la nécessité de prouver la convergence.

À l'oral 1 bac+3, la notion se présente avec les quatre énoncés, leurs preuves courtes, et un exemple de chaque comportement (monotone, alterné, divergent).

## Pour aller plus loin

- Si $f$ est de classe $C^1$ au voisinage d'un point fixe $\ell$ avec $|f'(\ell)| < 1$, le point fixe est **attractif** : la suite converge vers $\ell$ pour $u_0$ assez proche. Si $|f'(\ell)| > 1$, il est **répulsif** : aucune suite ne converge vers $\ell$, sauf celles qui l'atteignent en un nombre fini d'étapes.
- La suite logistique $u_{n+1} = r u_n (1 - u_n)$ montre, quand $r$ varie dans $[0, 4]$, tous les comportements : convergence, cycles, chaos.
