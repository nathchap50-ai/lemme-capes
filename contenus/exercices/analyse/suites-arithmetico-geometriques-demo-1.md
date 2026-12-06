---
id: suites-arithmetico-geometriques-demo-1
type: demonstration
titre: "Étude générale de u(n+1) = a u(n) + b"
notions: [suites-arithmetico-geometriques]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [passage-limite-sans-convergence]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a$ et $b$ deux réels avec $a \neq 1$, et $(u_n)_{n\in\mathbb{N}}$ définie par $u_0 \in \mathbb{R}$ et $u_{n+1} = a u_n + b$ pour tout $n$.

1. Montre que l'équation $x = ax + b$ admet une unique solution réelle $\ell$, que tu exprimeras.
2. Montre que la suite $(u_n - \ell)$ est géométrique ; en déduire $u_n$ en fonction de $n$.
3. Discute la limite de $(u_n)$ selon les valeurs de $a$ et de $u_0$.
4. On suppose $0 < a < 1$ et $u_0 < \ell$. Montre que $(u_n)$ est croissante et majorée par $\ell$.

## Indices
1. Pour 2, utilise l'égalité $\ell = a\ell + b$ pour faire disparaître $b$.
2. Pour 3, distingue $u_0 = \ell$, puis $|a| < 1$, $a > 1$, $a \leq -1$.
3. Pour $a \leq -1$, raisonne par l'absurde : exprime $a^n$ à l'aide de $u_n$.
4. Pour 4, calcule $u_{n+1} - u_n$ à l'aide de la formule explicite.

## Étape clé
Le cas $a \leq -1$ : montrer proprement qu'il n'y a pas de limite en se ramenant à $(a^n)$.

## Corrigé
**1.** $x = ax + b \iff (1-a)x = b \iff x = \dfrac{b}{1-a}$, car $1 - a \neq 0$. On note $\ell = \dfrac{b}{1-a}$.

**2.** Posons $v_n = u_n - \ell$. Pour tout $n$, puisque $b = \ell - a\ell$,
$$
v_{n+1} = a u_n + b - \ell = a u_n + \ell - a\ell - \ell = a(u_n - \ell) = a v_n.
$$
$(v_n)$ est géométrique de raison $a$, donc $v_n = a^n v_0$ et $u_n = a^n(u_0 - \ell) + \ell$ pour tout $n$.

**3.**
- Si $u_0 = \ell$ : $u_n = \ell$ pour tout $n$, la suite est constante.
- Si $|a| < 1$ : $a^n \to 0$, donc $u_n \to \ell$ par opérations sur les limites.
- Si $a > 1$ et $u_0 \neq \ell$ : $a^n \to +\infty$, donc $u_n \to +\infty$ si $u_0 - \ell > 0$, et $u_n \to -\infty$ si $u_0 - \ell < 0$.
- Si $a \leq -1$ et $u_0 \neq \ell$ : supposons que $(u_n)$ ait une limite $L$ (finie ou infinie). Alors $a^n = \dfrac{u_n - \ell}{u_0 - \ell}$ aurait une limite, finie ou infinie, par opérations. Or $(a^n)$ n'a pas de limite quand $a \leq -1$ : contradiction. Donc $(u_n)$ n'a pas de limite.

**4.** Pour tout $n$, $u_{n+1} - u_n = (a^{n+1} - a^n)(u_0 - \ell) = a^n(a - 1)(u_0 - \ell)$. Ici $a^n > 0$, $a - 1 < 0$ et $u_0 - \ell < 0$, donc $u_{n+1} - u_n > 0$ : la suite est strictement croissante. Enfin $u_n - \ell = a^n(u_0 - \ell) < 0$, donc $u_n < \ell$ pour tout $n$.

## Erreurs fréquentes
- Écrire « par passage à la limite, $\ell = a\ell + b$ » pour obtenir la limite : la convergence n'est acquise que pour $|a| < 1$ (ou $u_0 = \ell$).
- Oublier le cas $u_0 = \ell$ dans la discussion.
- Conclure « pas de limite » pour $a > 1$ : la limite est infinie.
