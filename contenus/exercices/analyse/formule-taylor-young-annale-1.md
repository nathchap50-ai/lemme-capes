---
id: formule-taylor-young-annale-1
type: annale-question
titre: "La tangente, meilleure approximation affine"
notions: [formule-taylor-young, tangente-approximation-affine]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2025, première épreuve écrite, problème 2 (meilleure approximation affine), questions 7 à 9"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 6
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable et $a \in \mathbb{R}$. On note $t$ la fonction affine tangente, $t(x) = f(a) + f'(a)(x - a)$. On appelle *approximation affine de $f$ en $a$* toute fonction affine $g$ telle que $g(a) = f(a)$.

1. Montre que $g$ est une approximation affine de $f$ en $a$ si et seulement s'il existe un réel $k$ tel que $g(x) = f(a) + k(x - a)$ pour tout $x$.
2. On fixe une approximation affine $g$ de pente $k \neq f'(a)$. Pour $x \neq a$, on pose $T(x) = \dfrac{f(x) - t(x)}{x - a}$ et $G(x) = \dfrac{f(x) - g(x)}{x - a}$. Détermine les limites de $T$ et de $G$ en $a$.
3. En déduire qu'il existe $\delta > 0$ tel que $|f(x) - t(x)| \leq |f(x) - g(x)|$ pour tout $x \in \,]a - \delta, a + \delta[$.
4. Relie le résultat de la question 2 à la formule de Taylor-Young.

## Indices
1. Une fonction affine s'écrit $x \mapsto mx + p$ ; impose la valeur en $a$.
2. $T(x)$ et $G(x)$ s'écrivent à l'aide du taux d'accroissement $\frac{f(x) - f(a)}{x - a}$.
3. Une fonction de limite non nulle reste, près de $a$, loin de $0$ ; une fonction de limite nulle devient petite.
4. Écris Taylor-Young à l'ordre $1$.

## Étape clé
Question 3 : comparer $|T(x)|$ et $|G(x)|$ près de $a$ à partir de leurs limites $0$ et $|f'(a) - k| > 0$, en choisissant $\varepsilon = \frac{|f'(a) - k|}{2}$.

## Corrigé
**1.** Si $g(x) = mx + p$ et $g(a) = f(a)$, alors $p = f(a) - ma$ et $g(x) = f(a) + m(x - a)$ : on prend $k = m$. Réciproquement, $x \mapsto f(a) + k(x-a)$ est affine et vaut $f(a)$ en $a$.

**2.** Pour $x \neq a$, en notant $\tau(x) = \frac{f(x) - f(a)}{x - a}$ :

$$
T(x) = \tau(x) - f'(a) \xrightarrow[x \to a]{} 0, \qquad G(x) = \tau(x) - k \xrightarrow[x \to a]{} f'(a) - k,
$$

car $\tau(x) \to f'(a)$ par dérivabilité de $f$ en $a$.

**3.** Posons $\eta = |f'(a) - k| > 0$. Par définition des limites, il existe $\delta > 0$ tel que, pour $0 < |x - a| < \delta$, $|T(x)| \leq \frac\eta2$ et $|G(x) - (f'(a) - k)| \leq \frac\eta2$ ; la seconde inégalité donne $|G(x)| \geq \eta - \frac\eta2 = \frac\eta2$. Ainsi $|T(x)| \leq |G(x)|$, et en multipliant par $|x - a| > 0$ :

$$
|f(x) - t(x)| \leq |f(x) - g(x)| \quad \text{pour } 0 < |x - a| < \delta.
$$

En $x = a$, les deux membres sont nuls. L'inégalité vaut donc sur $]a - \delta, a + \delta[$ : la tangente est, au voisinage de $a$, une meilleure approximation affine que toute autre.

**4.** $T(x) \to 0$ signifie $f(x) - t(x) = o(x - a)$, c'est-à-dire $f(x) = f(a) + f'(a)(x-a) + o(x-a)$ : c'est la formule de Taylor-Young à l'ordre $1$. Pour $g$, en revanche, $f(x) - g(x) \sim (f'(a) - k)(x - a)$ n'est pas négligeable devant $x - a$. La tangente est la seule approximation affine dont l'erreur est un $o(x - a)$.

## Erreurs fréquentes
- À la question 3, passer directement de « $T \to 0$ et $G \to f'(a) - k \neq 0$ » à l'inégalité sans exhiber de voisinage.
- Oublier le cas $x = a$, où $T$ et $G$ ne sont pas définies.
- Penser que l'inégalité vaut sur tout $\mathbb{R}$ : l'énoncé est local, comme Taylor-Young. Avec $f(x) = x^2$, $a = 0$, $g(x) = x$, en $x = 1$ on a $|f - t| = 1 > 0 = |f - g|$.
