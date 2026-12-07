---
id: criteres-divisibilite-calcul-1
type: calcul
titre: "Chiffres manquants et divisibilité par 36"
notions: [criteres-divisibilite]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [critere-produit-non-premiers]
reponse: '3852 \text{ et } 3456'
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche les chiffres $x$ et $y$ tels que le nombre de quatre chiffres $\overline{3x5y}$ soit divisible par $36$. Détermine tous ces nombres.

## Indices
1. $36 = 4 \times 9$ avec $\operatorname{pgcd}(4, 9) = 1$.
2. Divisibilité par $4$ : le nombre $\overline{5y}$ doit être multiple de $4$.
3. Divisibilité par $9$ : $3 + x + 5 + y$ doit être multiple de $9$.

## Étape clé
Décomposer $36$ en facteurs premiers entre eux, $4 \times 9$, et non en $6 \times 6$ ou $3 \times 12$.

## Corrigé
Comme $36 = 4 \times 9$ avec $4$ et $9$ premiers entre eux, $36 \mid n$ si et seulement si $4 \mid n$ et $9 \mid n$ (sens direct évident ; réciproquement, si $n = 4k$ et $9 \mid n$, alors $9$ divise $8k$ et $9k$, donc $k$).

- $4 \mid \overline{3x5y}$ si et seulement si $4 \mid \overline{5y} = 50 + y$. Les multiples de $4$ entre $50$ et $59$ sont $52$ et $56$ : $y \in \{2, 6\}$.
- $9 \mid \overline{3x5y}$ si et seulement si $9 \mid 8 + x + y$.
  - Si $y = 2$ : $9 \mid 10 + x$ avec $0 \leq x \leq 9$, donc $x = 8$.
  - Si $y = 6$ : $9 \mid 14 + x$, donc $x = 4$.

Les nombres sont $3\,852$ et $3\,456$. Contrôle : $3\,852 = 36 \times 107$ et $3\,456 = 36 \times 96$.

## Erreurs fréquentes
- Tester la divisibilité par $4$ sur le seul chiffre des unités.
- Utiliser $36 = 6 \times 6$ : « divisible par $6$ » ne suffit évidemment pas.
