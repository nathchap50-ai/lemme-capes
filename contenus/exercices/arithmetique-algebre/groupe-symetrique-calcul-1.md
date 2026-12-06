---
id: groupe-symetrique-calcul-1
type: calcul
titre: "Décomposer une permutation de S8"
notions: [groupe-symetrique]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [signature-cycle]
reponse: '\sigma = (1\ 4\ 3)(2\ 6)(7\ 8),\ \text{ordre } 6,\ \varepsilon(\sigma) = 1,\ \sigma^{2026} = (1\ 4\ 3)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\sigma \in S_8$ définie par
$$
\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 4 & 6 & 1 & 3 & 5 & 2 & 8 & 7 \end{pmatrix}.
$$
1. Décompose $\sigma$ en produit de cycles à supports disjoints.
2. Donne l'ordre et la signature de $\sigma$.
3. Calcule $\sigma^{2026}$.

## Indices
1. Suis l'orbite de $1$ : $1 \mapsto 4 \mapsto \cdots$
2. L'ordre est le PPCM des longueurs ; la signature est le produit des $(-1)^{p-1}$.
3. Réduis $2026$ modulo l'ordre, puis calcule chaque cycle séparément.

## Étape clé
Pour la puissance, travailler cycle par cycle : un $p$-cycle élevé à une puissance multiple de $p$ donne l'identité.

## Corrigé
1. $1 \mapsto 4 \mapsto 3 \mapsto 1$ ; $2 \mapsto 6 \mapsto 2$ ; $5 \mapsto 5$ ; $7 \mapsto 8 \mapsto 7$. Donc
$$
\sigma = (1\ 4\ 3)(2\ 6)(7\ 8).
$$
2. Ordre : $\operatorname{ppcm}(3, 2, 2) = 6$. Signature : $(-1)^2 \times (-1) \times (-1) = 1$.
3. $2026 = 6 \times 337 + 4$, donc $\sigma^{2026} = \sigma^4$. Les cycles commutent : $\sigma^4 = (1\ 4\ 3)^4 (2\ 6)^4 (7\ 8)^4 = (1\ 4\ 3)$, car $(1\ 4\ 3)^3 = \operatorname{id}$ et les transpositions sont d'ordre $2$.

$\sigma^{2026} = (1\ 4\ 3)$.

## Erreurs fréquentes
- Écrire l'ordre comme somme des longueurs ($7$) ou comme produit ($12$).
