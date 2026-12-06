---
id: caracterisation-sequentielle-demo-1
type: demonstration
titre: "Sinus de 1/x : pas de limite, mais un prolongement après multiplication par x"
notions: [caracterisation-sequentielle]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [une-suite-suffit-pour-la-limite]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x \neq 0$, on pose $f(x) = \sin\frac{1}{x}$ et $g(x) = x\sin\frac{1}{x}$.

1. Montre que $f$ n'admet pas de limite en $0$.
2. Montre que $g$ se prolonge par continuité en $0$.
3. Le prolongement de $g$ est-il dérivable en $0$ ?

## Indices
1. Cherche des réels $x$ proches de $0$ où $\sin\frac{1}{x}$ vaut $0$, et d'autres où il vaut $1$.
2. Pour $g$, encadre $|g(x)|$.
3. Pour la dérivabilité, écris le taux d'accroissement de $g$ en $0$ : tu retrouves $f$.

## Étape clé
Choisir deux suites **précises**, tendant vers $0$ et à valeurs dans $\mathbb{R}^*$, puis invoquer le sens direct de la caractérisation séquentielle pour conclure par l'absurde.

## Corrigé
**1.** Pour $n \geq 1$, posons $x_n = \frac{1}{2n\pi}$ et $y_n = \frac{1}{2n\pi + \frac{\pi}{2}}$. Ce sont des réels non nuls qui tendent vers $0$, et
$$
f(x_n) = \sin(2n\pi) = 0, \qquad f(y_n) = \sin\left(2n\pi + \frac{\pi}{2}\right) = 1 .
$$
Si $f$ admettait une limite $\ell$ en $0$, la caractérisation séquentielle donnerait $f(x_n) \to \ell$ et $f(y_n) \to \ell$, d'où $\ell = 0$ et $\ell = 1$ : c'est absurde. Donc $f$ n'a pas de limite en $0$.

**2.** Pour $x \neq 0$, $|g(x)| = |x| \cdot \left|\sin\frac{1}{x}\right| \leq |x|$, et $|x| \to 0$. Par encadrement, $g(x) \to 0$ quand $x \to 0$. En posant $g(0) = 0$, on obtient une fonction continue en $0$ (et continue sur $\mathbb{R}^*$ comme produit et composée de fonctions continues).

**3.** Pour $x \neq 0$, le taux d'accroissement en $0$ vaut
$$
\frac{g(x) - g(0)}{x - 0} = \sin\frac{1}{x} = f(x),
$$
qui n'a pas de limite en $0$ d'après la question 1. Le prolongement de $g$ n'est donc pas dérivable en $0$.

## Erreurs fréquentes
- Conclure à la non-existence avec une seule suite.
- Prendre $x_n = 2n\pi$ : cette suite tend vers $+\infty$, pas vers $0$.
- Écrire « $\sin\frac{1}{x}$ oscille, donc pas de limite » sans preuve.
- Oublier, à la question 2, de définir la valeur $g(0)$.
