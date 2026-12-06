---
id: sous-groupes-de-z-vf-1
type: vrai-faux
titre: "Un sous-groupe défini par une divisibilité"
notions: [sous-groupes-de-z]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $H = \{n \in \mathbb{Z},\ 4 \mid 6n\}$. Vrai ou faux : $H$ est un sous-groupe de $\mathbb{Z}$ égal à $4\mathbb{Z}$.

## Indices
1. Vérifie que $H$ est un sous-groupe.
2. Est-ce que $2 \in H$ ?
3. Simplifie la condition $4 \mid 6n$.

## Étape clé
$4 \mid 6n \iff 2 \mid 3n \iff 2 \mid n$, par Gauss.

## Corrigé
**Faux** : $H$ est bien un sous-groupe, mais c'est $2\mathbb{Z}$.

$H$ est un sous-groupe : $0 \in H$, et si $4 \mid 6n$ et $4 \mid 6m$, alors $4 \mid 6(n - m)$.

Pour $n \in \mathbb{Z}$ : $4 \mid 6n \iff 2 \mid 3n$ (on divise $6n = 4k$ par $2$) $\iff 2 \mid n$ (Gauss, $\operatorname{pgcd}(2, 3) = 1$). Donc $H = 2\mathbb{Z} \neq 4\mathbb{Z}$ ; par exemple $2 \in H$ car $12 = 3 \times 4$.
