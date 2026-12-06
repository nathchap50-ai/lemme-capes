---
id: ensembles-denombrables-demo-1
type: demonstration
titre: "Une bijection explicite de N² sur N*"
notions: [ensembles-denombrables]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [q-non-denombrable]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\varphi : \mathbb{N}^2 \to \mathbb{N}^*$, $(p, q) \mapsto 2^p(2q + 1)$.

1. Montre que $\varphi$ est surjective.
2. Montre que $\varphi$ est injective.
3. En déduire que $\mathbb{N}^2$ est dénombrable, puis que $\mathbb{Z} \times \mathbb{Z}$ l'est aussi.

## Indices
1. Pour la surjectivité, pour $m \in \mathbb{N}^*$, considère le plus grand $p$ tel que $2^p$ divise $m$.
2. Pour l'injectivité, suppose $2^p(2q + 1) = 2^{p'}(2q' + 1)$ avec $p < p'$ et cherche une contradiction de parité.
3. Pour $\mathbb{Z}^2$, compose avec une bijection de $\mathbb{Z}$ sur $\mathbb{N}$ appliquée à chaque coordonnée.

## Étape clé
L'unicité de l'écriture $m = 2^p \times (\text{impair})$, obtenue en comparant les exposants de $2$.

## Corrigé
**1.** Soit $m \in \mathbb{N}^*$. L'ensemble des $k \in \mathbb{N}$ tels que $2^k \mid m$ contient $0$ et est majoré par $m$ (car $2^k \leq m$ pour un tel $k$, et $2^k > k$) : il a un plus grand élément $p$. Alors $m = 2^p u$ avec $u$ impair (sinon $2^{p+1} \mid m$). En écrivant $u = 2q + 1$ avec $q \in \mathbb{N}$, on obtient $m = \varphi(p, q)$.

**2.** Supposons $2^p(2q + 1) = 2^{p'}(2q' + 1)$. Si $p < p'$, en divisant par $2^p$ : $2q + 1 = 2^{p' - p}(2q' + 1)$, impair à gauche et pair à droite, contradiction. Par symétrie, $p > p'$ est impossible aussi, donc $p = p'$, puis $2q + 1 = 2q' + 1$ et $q = q'$.

**3.** $\varphi$ est une bijection de $\mathbb{N}^2$ sur $\mathbb{N}^*$, et $m \mapsto m - 1$ est une bijection de $\mathbb{N}^*$ sur $\mathbb{N}$ : leur composée est une bijection de $\mathbb{N}^2$ sur $\mathbb{N}$. Si $g : \mathbb{Z} \to \mathbb{N}$ est une bijection, $(a, b) \mapsto (g(a), g(b))$ est une bijection de $\mathbb{Z}^2$ sur $\mathbb{N}^2$ ; en composant, $\mathbb{Z}^2$ est dénombrable.

## Erreurs fréquentes
- Affirmer l'existence du plus grand exposant $p$ sans justifier (partie non vide et majorée de $\mathbb{N}$).
- Oublier que l'ensemble d'arrivée est $\mathbb{N}^*$ et non $\mathbb{N}$ : $0$ n'est pas atteint.
