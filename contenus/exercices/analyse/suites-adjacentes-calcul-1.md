---
id: suites-adjacentes-calcul-1
type: calcul
titre: "Dichotomie pour racine de 2"
notions: [suites-adjacentes]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'a_3 = 1{,}375,\ b_3 = 1{,}5,\ N = 10'
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $a_0 = 1$, $b_0 = 2$ et, pour tout $n \in \mathbb{N}$, $m_n = \frac{a_n + b_n}{2}$ puis :
- si $m_n^2 \leq 2$ : $a_{n+1} = m_n$ et $b_{n+1} = b_n$ ;
- sinon : $a_{n+1} = a_n$ et $b_{n+1} = m_n$.

1. Calcule $a_1, b_1, a_2, b_2, a_3, b_3$.
2. Montre que $(a_n)$ et $(b_n)$ sont adjacentes et que leur limite commune est $\sqrt2$.
3. Détermine le plus petit entier $N$ tel que $b_N - a_N \leq 10^{-3}$.

## Indices
1. Vérifie par récurrence que $a_n^2 \leq 2 < b_n^2$ et $b_n - a_n = \frac{1}{2^n}$.
2. Pour la limite, passe à la limite dans $a_n^2 \leq 2 \leq b_n^2$.
3. $2^{10} = 1024$.

## Étape clé
Établir la propriété invariante $a_n^2 \leq 2 < b_n^2$, qui fournit l'équation de la limite.

## Corrigé
**1.**
- $m_0 = 1{,}5$ et $1{,}5^2 = 2{,}25 > 2$ : $a_1 = 1$, $b_1 = 1{,}5$.
- $m_1 = 1{,}25$ et $1{,}25^2 = 1{,}5625 \leq 2$ : $a_2 = 1{,}25$, $b_2 = 1{,}5$.
- $m_2 = 1{,}375$ et $1{,}375^2 = 1{,}890625 \leq 2$ : $a_3 = 1{,}375$, $b_3 = 1{,}5$.

**2.** Par récurrence, pour tout $n$ : $1 \leq a_n \leq b_n$, $a_n^2 \leq 2 < b_n^2$ et $b_n - a_n = \frac{1}{2^n}$. C'est vrai pour $n = 0$. Si c'est vrai au rang $n$, alors $a_n \leq m_n \leq b_n$ ; dans le premier cas $a_{n+1} = m_n$ vérifie $m_n^2 \leq 2$ et $b_{n+1} = b_n$, dans le second $b_{n+1} = m_n$ vérifie $m_n^2 > 2$ et $a_{n+1} = a_n$ ; dans les deux cas l'intervalle est coupé en deux : $b_{n+1} - a_{n+1} = \frac{b_n - a_n}{2} = \frac{1}{2^{n+1}}$.

Dans les deux cas, $a_{n+1} \geq a_n$ et $b_{n+1} \leq b_n$ : $(a_n)$ est croissante, $(b_n)$ décroissante, et $b_n - a_n = \frac{1}{2^n} \to 0$. Les suites sont adjacentes ; notons $\ell$ leur limite commune, avec $\ell \geq a_0 = 1$.

En passant à la limite dans $a_n^2 \leq 2$ et $2 < b_n^2$ (l'inégalité stricte devient large), on obtient $\ell^2 \leq 2 \leq \ell^2$, donc $\ell^2 = 2$ et, comme $\ell > 0$, $\ell = \sqrt2$.

**3.** $b_N - a_N = \frac{1}{2^N} \leq 10^{-3} \iff 2^N \geq 1000$. Comme $2^9 = 512 < 1000 \leq 1024 = 2^{10}$, le plus petit entier convenable est $N = 10$.

## Erreurs fréquentes
- Conserver l'inégalité stricte $2 < \ell^2$ à la limite.
- Répondre $N = 9$ en confondant $2^9$ et $10^3$.
- Prouver seulement $b_n - a_n \to 0$ sans les monotonies.
