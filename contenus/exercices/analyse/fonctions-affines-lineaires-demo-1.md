---
id: fonctions-affines-lineaires-demo-1
type: demonstration
titre: "Caractériser les fonctions affines par leurs accroissements"
notions: [fonctions-affines-lineaires]
geste: rediger-preuve
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$.

1. Montre que $f$ est affine si et seulement si le quotient $\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ prend la même valeur pour tous réels $x_1 \neq x_2$.
2. Montre que $f$ est linéaire si et seulement si $f(kx) = kf(x)$ pour tous réels $k$ et $x$.
3. Montre que, pour $x_1 \neq x_2$ et $y_1, y_2$ réels, il existe une unique fonction affine $f$ telle que $f(x_1) = y_1$ et $f(x_2) = y_2$.

## Indices
1. Pour le sens réciproque de la question 1, fixe $x_1 = 0$.
2. Pour la question 2, choisis $x = 1$.
3. Pour la question 3, écris le système en $a$ et $b$ et soustrais les deux équations.

## Étape clé
Dans la question 1, voir que la constance du quotient avec $x_1 = 0$ donne directement $f(x) = f(0) + ax$ pour tout $x \neq 0$, et que cette formule reste vraie en $x = 0$.

## Corrigé
**1.** Si $f(x) = ax + b$, alors pour $x_1 \neq x_2$, $\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{a(x_2 - x_1)}{x_2 - x_1} = a$, qui ne dépend pas de $x_1, x_2$.

Réciproquement, notons $a$ la valeur commune du quotient. Pour $x \neq 0$, avec $x_1 = 0$ et $x_2 = x$ : $f(x) - f(0) = ax$, donc $f(x) = ax + f(0)$. Cette égalité vaut aussi pour $x = 0$. Ainsi $f$ est affine, avec $b = f(0)$.

**2.** Si $f(x) = ax$, alors $f(kx) = a(kx) = k(ax) = kf(x)$. Réciproquement, si $f(kx) = kf(x)$ pour tous $k$, $x$, on prend $x = 1$ : $f(k) = k\,f(1)$ pour tout réel $k$, donc $f$ est linéaire de coefficient $f(1)$.

**3.** Une fonction affine $x \mapsto ax + b$ convient si et seulement si $ax_1 + b = y_1$ et $ax_2 + b = y_2$. En soustrayant, $a(x_2 - x_1) = y_2 - y_1$ ; comme $x_2 \neq x_1$, $a = \frac{y_2 - y_1}{x_2 - x_1}$, puis $b = y_1 - ax_1$. Réciproquement, ces valeurs vérifient les deux équations (la seconde car $ax_2 + b = a(x_2 - x_1) + y_1 = y_2$). D'où l'existence et l'unicité.

## Erreurs fréquentes
- Ne démontrer qu'un sens de l'équivalence.
- Oublier de vérifier la formule $f(x) = ax + f(0)$ en $x = 0$, exclu du calcul du quotient.
- Dans la question 3, trouver $a$ et $b$ sans vérifier qu'ils conviennent (ou sans signaler que le calcul est réversible).
