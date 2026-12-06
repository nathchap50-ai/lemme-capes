---
id: regularite-limite-uniforme-demo-1
type: demonstration
titre: "Continuité d'une limite uniforme"
notions: [regularite-limite-uniforme]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [limite-simple-continue]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$ et $(f_n)$ une suite de fonctions continues de $I$ dans $\mathbb{R}$ qui converge uniformément vers $f$ sur $I$.

1. Démontre que $f$ est continue sur $I$.
2. Pour $n \in \mathbb{N}$ et $x \geq 0$, on pose $g_n(x) = \dfrac{x^n}{1 + x^n}$. Détermine la limite simple $g$ de $(g_n)$ sur $[0, +\infty[$ et déduis-en que la convergence n'est pas uniforme sur $[0, +\infty[$.
3. Montre que la convergence est uniforme sur $[0,a]$ pour tout $a \in [0,1[$.

## Indices
1. Fixe $a \in I$ et $\varepsilon > 0$, puis **un seul** entier $n$ adapté à $\varepsilon$.
2. Découpe $|f(x) - f(a)|$ en trois morceaux en passant par $f_n(x)$ et $f_n(a)$.
3. Pour la question 2, distingue $x < 1$, $x = 1$ et $x > 1$.
4. Pour la question 3, $g_n$ est croissante sur $[0, +\infty[$.

## Étape clé
Choisir $n$ **avant** $\eta$, grâce à la convergence uniforme, pour que le même $n$ contrôle $|f - f_n|$ au point $x$ et au point $a$.

## Corrigé
**1.** Soit $a \in I$ et $\varepsilon > 0$. Par convergence uniforme, il existe $n$ tel que, pour tout $y \in I$, $|f_n(y) - f(y)| \leq \varepsilon$. On fixe cet entier $n$. La fonction $f_n$ est continue en $a$ : il existe $\eta > 0$ tel que, pour tout $x \in I$ avec $|x - a| \leq \eta$, $|f_n(x) - f_n(a)| \leq \varepsilon$. Pour un tel $x$ :
$$
|f(x) - f(a)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)| \leq \varepsilon + \varepsilon + \varepsilon = 3\varepsilon.
$$
Donc $f$ est continue en $a$, et ce pour tout $a \in I$.

**2.** Si $0 \leq x < 1$, $x^n \to 0$ donc $g_n(x) \to 0$. Si $x = 1$, $g_n(1) = \frac12$. Si $x > 1$, $g_n(x) = \dfrac{1}{1 + x^{-n}}$ et $x^{-n} \to 0$, donc $g_n(x) \to 1$. La limite simple $g$ vaut $0$ sur $[0,1[$, $\frac12$ en $1$ et $1$ sur $]1, +\infty[$ : elle n'est pas continue en $1$. Les $g_n$ sont continues sur $[0, +\infty[$ ; si la convergence était uniforme, $g$ serait continue d'après la question 1. Elle ne l'est donc pas.

**3.** Soit $a \in [0,1[$. La fonction $t \mapsto \frac{t}{1+t} = 1 - \frac{1}{1+t}$ est croissante sur $[0, +\infty[$ et $x \mapsto x^n$ aussi, donc $g_n$ est croissante sur $[0, +\infty[$. Pour $x \in [0,a]$ :
$$
|g_n(x) - g(x)| = g_n(x) \leq g_n(a) \leq a^n,
$$
et $a^n \to 0$ (pour $a = 0$, $g_n(0) = 0$ dès que $n \geq 1$). La convergence est uniforme sur $[0,a]$.

## Erreurs fréquentes
- Choisir $\eta$ avant $n$, ou faire dépendre $n$ de $x$ : on retombe sur la convergence simple, qui ne suffit pas.
- Dans la question 2, conclure « pas uniforme » sans dire que les $g_n$ sont continues : c'est cette hypothèse qui fait fonctionner la contraposée.
- Dans la question 3, majorer par $x^n$, qui dépend de $x$, sans passer à $a^n$.
