---
id: derivation-suites-fonctions-vf-1
type: vrai-faux
titre: "Dérivées uniformément convergentes sur ℝ tout entier"
notions: [derivation-suites-fonctions]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Soit $(f_n)$ une suite de fonctions de classe $C^1$ sur $\mathbb{R}$. Si $(f_n(0))$ converge et si $(f_n')$ converge uniformément sur $\mathbb{R}$, alors $(f_n)$ converge uniformément sur $\mathbb{R}$. »

Que devient l'assertion si l'on remplace $\mathbb{R}$ par un intervalle **borné** $I$ contenant $0$ ?

## Indices
1. Le théorème de dérivation conclut à la convergence uniforme de $(f_n)$ sur tout **segment** : pourquoi pas mieux ?
2. Cherche des fonctions dont les dérivées sont des constantes qui tendent vers $0$.
3. Pour un intervalle borné, écris $f_n(x) = f_n(0) + \int_0^x f_n'$.

## Étape clé
L'écart $f_n(x) - f(x)$ est contrôlé par $\lvert f_n(0) - f(0)\rvert + \lvert x\rvert\,\|f_n' - g\|_\infty$ : le facteur $\lvert x\rvert$ est borné sur un intervalle borné, pas sur $\mathbb{R}$.

## Corrigé
**Faux sur $\mathbb{R}$.** Soit $f_n(x) = \frac{x}{n}$ pour $n \geq 1$. Les $f_n$ sont de classe $C^1$, $f_n(0) = 0$, et $f_n' = \frac1n$ converge uniformément vers $0$ sur $\mathbb{R}$. La suite $(f_n)$ converge simplement vers $0$, mais $f_n(n) = 1$ pour tout $n$ : la convergence n'est pas uniforme sur $\mathbb{R}$. Elle l'est sur tout segment $[-A, A]$ ($\sup = \frac An$), comme le dit le théorème.

**Vrai sur un intervalle borné.** Soit $I$ un intervalle borné contenant $0$, de longueur $L$. Notons $\ell = \lim f_n(0)$ et $g$ la limite uniforme de $(f_n')$ sur $I$ ; $g$ est continue comme limite uniforme de fonctions continues. Posons $f(x) = \ell + \int_0^x g$. Pour tout $x \in I$,
$$
\lvert f_n(x) - f(x)\rvert = \left\lvert f_n(0) - \ell + \int_0^x (f_n' - g)\right\rvert \leq \lvert f_n(0) - \ell\rvert + L\,\|f_n' - g\|_{\infty, I},
$$
majorant indépendant de $x$ qui tend vers $0$ : $(f_n)$ converge uniformément vers $f$ sur $I$, même si $I$ est ouvert.

## Erreurs fréquentes
- Citer le théorème de dérivation comme s'il donnait la convergence uniforme de $(f_n)$ sur tout l'intervalle : il la donne sur tout segment.
- Dans le cas borné, oublier que $g$ doit être continue (ou au moins intégrable) pour écrire $\int_0^x g$.
- Majorer $\left\lvert\int_0^x (f_n' - g)\right\rvert$ par $\lvert x\rvert\,\|f_n' - g\|_\infty$ puis conclure sur $\mathbb{R}$ : $\lvert x\rvert$ n'est pas borné.
