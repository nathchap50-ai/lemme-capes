---
notions: [ensembles-denombrables]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## « Dénombrable » et « au plus dénombrable » {#definition}
$E$ est dénombrable s'il existe une bijection de $\mathbb{N}$ sur $E$ ; au plus dénombrable s'il est fini ou dénombrable, ce qui équivaut à l'existence d'une injection de $E$ dans $\mathbb{N}$. Préciser la convention : certains auteurs disent « dénombrable » pour « au plus dénombrable ».

## Une bijection explicite de $\mathbb{N}$ sur $\mathbb{Z}$ {#n-z}
$n \mapsto \frac{n}{2}$ si $n$ est pair, $n \mapsto -\frac{n + 1}{2}$ si $n$ est impair : $0, -1, 1, -2, 2, \dots$

## Une bijection explicite de $\mathbb{N}^2$ sur $\mathbb{N}^*$ {#n2}
$(p, q) \mapsto 2^p(2q + 1)$ : tout entier non nul s'écrit de façon unique comme une puissance de $2$ fois un nombre impair.

## Réunion d'ensembles au plus dénombrables {#reunion}
Une réunion **dénombrable** (ou finie) d'ensembles au plus dénombrables est au plus dénombrable. Exemple : $\mathbb{Q} = \bigcup_{q \geq 1} \left\{ \frac{p}{q} \mid p \in \mathbb{Z} \right\}$.

## Ensembles non dénombrables à connaître {#non-denombrables}
$\mathbb{R}$, tout intervalle non trivial, $\mathbb{R} \setminus \mathbb{Q}$ (sinon $\mathbb{R}$ serait réunion de deux dénombrables), $\mathcal{P}(\mathbb{N})$.

## Dans l'argument diagonal de Cantor, pourquoi éviter les chiffres $0$ et $9$ ? {#diagonale}
À cause des décimaux qui ont deux développements ($0{,}1 = 0{,}0999\ldots$) : le réel construit pourrait égaler un $x_n$ tout en ayant un développement différent.
