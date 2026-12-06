---
id: series-de-fonctions-calcul-1
type: calcul
titre: "Une somme de fonctions continues discontinue"
notions: [series-de-fonctions]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [limite-simple-continue]
reponse: 'S(x) = 1 \text{ si } x \neq 0, \quad S(0) = 0'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$ et $x \in \mathbb{R}$, on pose $f_n(x) = \dfrac{x^2}{(1 + x^2)^n}$.

1. Montre que $\sum_{n \geq 1} f_n$ converge simplement sur $\mathbb{R}$ et calcule sa somme $S(x)$.
2. La convergence est-elle uniforme sur $\mathbb{R}$ ?
3. Soit $a > 0$. Montre que la série converge normalement sur $D_a = \{x \in \mathbb{R} : |x| \geq a\}$.

## Indices
1. À $x \neq 0$ fixé, reconnais une série géométrique, qui commence au rang $1$.
2. Les $f_n$ sont continues ; et $S$ ?
3. Pour la question 3, $f_n(x)$ est une fonction de $t = x^2$ ; étudie $t \mapsto \frac{t}{(1+t)^n}$ sur $[a^2, +\infty[$ pour $n$ assez grand.

## Étape clé
Remarquer que la somme est discontinue en $0$ et en déduire, par contraposée du théorème de continuité, l'absence de convergence uniforme.

## Corrigé
**1.** Si $x = 0$, tous les termes sont nuls et $S(0) = 0$. Si $x \neq 0$, $q = \frac{1}{1 + x^2} \in \,]0,1[$ et $f_n(x) = x^2 q^n$ : série géométrique convergente, de somme
$$
S(x) = x^2 \sum_{n=1}^{+\infty} q^n = x^2 \cdot \frac{q}{1 - q} = x^2 \cdot \frac{1}{x^2} = 1,
$$
car $\frac{q}{1-q} = \frac{1/(1+x^2)}{x^2/(1+x^2)} = \frac{1}{x^2}$. Ainsi $S(x) = 1$ pour $x \neq 0$ et $S(0) = 0$.

**2.** Les $f_n$ sont continues sur $\mathbb{R}$. Si la convergence était uniforme sur $\mathbb{R}$, $S$ serait continue ; or $S(x) \to 1 \neq 0 = S(0)$ quand $x \to 0$. La convergence n'est donc pas uniforme sur $\mathbb{R}$, ni sur aucun intervalle contenant $0$ et non réduit à un point.

**3.** Pour $t \geq 0$ et $n \geq 2$, posons $\varphi_n(t) = \dfrac{t}{(1+t)^n}$, de sorte que $f_n(x) = \varphi_n(x^2)$. Alors
$$
\varphi_n'(t) = \frac{(1+t) - nt}{(1+t)^{n+1}} = \frac{1 - (n-1)t}{(1+t)^{n+1}},
$$
négative pour $t \geq \frac{1}{n-1}$. Si $n \geq 1 + \frac{1}{a^2}$, alors $\frac{1}{n-1} \leq a^2$, $\varphi_n$ décroît sur $[a^2, +\infty[$, et
$$
\|f_n\|_{\infty, D_a} = \varphi_n(a^2) = \frac{a^2}{(1 + a^2)^n}.
$$
C'est, à partir d'un certain rang, le terme général d'une série géométrique de raison $\frac{1}{1+a^2} \in \,]0,1[$. Les premiers termes sont finis, puisque $0 \leq f_n(x) \leq \frac{x^2}{1+x^2} \leq 1$ pour $n \geq 1$. Donc $\sum \|f_n\|_{\infty, D_a}$ converge : la série converge normalement sur $D_a$. On retrouve que $S$ est continue sur $D_a$ (elle y est constante égale à $1$).

## Erreurs fréquentes
- Oublier le cas $x = 0$, où la raison vaut $1$ et la formule géométrique ne s'applique pas.
- Écrire la somme géométrique à partir du rang $0$ ($\frac{1}{1-q}$) alors que la série commence au rang $1$.
- Déclarer la convergence uniforme sur $\mathbb{R}$ « parce que la série géométrique converge ».
- Majorer $f_n(x)$ par une expression qui dépend encore de $x$.
