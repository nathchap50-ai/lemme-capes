---
id: decomposition-facteurs-premiers-calcul-1
type: calcul
titre: "Le plus petit entier à douze diviseurs"
notions: [decomposition-facteurs-premiers]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [nombre-diviseurs-produit-exposants]
reponse: '60'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le plus petit entier naturel ayant exactement $12$ diviseurs positifs.

## Indices
1. Si $n = \prod p_i^{\alpha_i}$, le nombre de diviseurs est $\prod (\alpha_i + 1)$.
2. Écris $12$ comme produit de facteurs $\geq 2$ de toutes les façons possibles.
3. Pour une liste d'exposants donnée, le plus petit $n$ s'obtient en mettant les plus grands exposants sur les plus petits premiers.

## Étape clé
Énumérer les factorisations $12 = 12 = 6 \times 2 = 4 \times 3 = 3 \times 2 \times 2$, qui donnent les listes d'exposants possibles.

## Corrigé
Soit $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ avec $\prod (\alpha_i + 1) = 12$. Les écritures de $12$ comme produit de facteurs $\geq 2$ (à l'ordre près) sont $12$, $6 \times 2$, $4 \times 3$, $3 \times 2 \times 2$. Les exposants correspondants sont $(11)$, $(5, 1)$, $(3, 2)$, $(2, 1, 1)$.

Pour des exposants fixés, $n$ est minimal quand les premiers sont $2, 3, 5, \dots$ et que les plus grands exposants vont aux plus petits premiers :
- $(11)$ : $2^{11} = 2\,048$ ;
- $(5, 1)$ : $2^5 \times 3 = 96$ ;
- $(3, 2)$ : $2^3 \times 3^2 = 72$ ;
- $(2, 1, 1)$ : $2^2 \times 3 \times 5 = 60$.

Le plus petit est $60$. Contrôle : diviseurs de $60$ : $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$, soit $12$.

## Erreurs fréquentes
- Oublier une factorisation de $12$, en particulier celle à trois facteurs.
- Utiliser $\prod \alpha_i = 12$ au lieu de $\prod (\alpha_i + 1) = 12$.
