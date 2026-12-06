---
id: convergence-simple-uniforme-calcul-1
type: calcul
titre: "Norme infinie de x/(1+nx²)"
notions: [convergence-simple-uniforme]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{1}{2\sqrt{n}}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$ et $x \in \mathbb{R}$, on pose $f_n(x) = \dfrac{x}{1 + nx^2}$.

1. Détermine la limite simple $f$ de $(f_n)$ sur $\mathbb{R}$.
2. Calcule $\|f_n - f\|_{\infty} = \sup_{x \in \mathbb{R}} |f_n(x) - f(x)|$.
3. Conclus sur la convergence uniforme de $(f_n)$ sur $\mathbb{R}$.

## Indices
1. Pour $x$ fixé non nul, le dénominateur tend vers $+\infty$.
2. $f_n$ est impaire : il suffit d'étudier $f_n$ sur $[0, +\infty[$.
3. Calcule $f_n'(x)$ et repère où elle s'annule ; ou utilise $1 + nx^2 \geq 2\sqrt{n}\,|x|$.

## Étape clé
Calculer le sup à $n$ fixé par une étude de fonction (ou une inégalité indépendante de $x$), et non la limite à $x$ fixé.

## Corrigé
**1.** $f_n(0) = 0$. Pour $x \neq 0$ fixé, $1 + nx^2 \to +\infty$, donc $f_n(x) \to 0$. La limite simple est la fonction nulle $f = 0$.

**2.** $f_n$ est impaire, donc $\sup_{\mathbb{R}} |f_n| = \sup_{[0,+\infty[} f_n$ (car $f_n \geq 0$ sur $[0,+\infty[$). Sur $\mathbb{R}$, $f_n$ est dérivable et
$$
f_n'(x) = \frac{(1 + nx^2) - x \cdot 2nx}{(1 + nx^2)^2} = \frac{1 - nx^2}{(1 + nx^2)^2}.
$$
Sur $[0, +\infty[$, $f_n'$ est positive sur $\left[0, \frac{1}{\sqrt n}\right]$ et négative sur $\left[\frac{1}{\sqrt n}, +\infty\right[$. Le maximum de $f_n$ sur $[0, +\infty[$ est donc
$$
f_n\!\left(\frac{1}{\sqrt n}\right) = \frac{1/\sqrt n}{1 + 1} = \frac{1}{2\sqrt n}.
$$
Ainsi $\|f_n - f\|_\infty = \dfrac{1}{2\sqrt n}$.

Variante sans dérivée : $(1 - \sqrt n\,|x|)^2 \geq 0$ donne $1 + nx^2 \geq 2\sqrt n\,|x|$, donc $|f_n(x)| \leq \frac{1}{2\sqrt n}$ pour tout $x$, avec égalité en $x = \frac{1}{\sqrt n}$.

**3.** $\|f_n - f\|_\infty = \frac{1}{2\sqrt n} \to 0$ : $(f_n)$ converge uniformément vers la fonction nulle sur $\mathbb{R}$.

## Erreurs fréquentes
- Répondre « $\sup = 0$ » en confondant le sup à $n$ fixé avec la limite à $x$ fixé.
- Donner l'abscisse $\frac{1}{\sqrt n}$ du maximum au lieu de sa valeur.
- Oublier les $x < 0$ : ici l'imparité règle la question, mais il faut le dire.
