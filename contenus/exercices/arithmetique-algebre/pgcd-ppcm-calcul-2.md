---
id: pgcd-ppcm-calcul-2
type: calcul
titre: "PGCD et PPCM imposés"
notions: [pgcd-ppcm]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [pgcd-exposants-max]
reponse: '(12, 360),\ (24, 180),\ (36, 120),\ (60, 72)'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine tous les couples $(a, b)$ d'entiers naturels avec $a \leq b$, $\operatorname{pgcd}(a, b) = 12$ et $\operatorname{ppcm}(a, b) = 360$.

## Indices
1. Écris $a = 12a'$ et $b = 12b'$ avec $\operatorname{pgcd}(a', b') = 1$.
2. Utilise $\operatorname{pgcd}(a, b) \times \operatorname{ppcm}(a, b) = ab$ pour trouver $a'b'$.
3. Il reste à écrire $30$ comme produit de deux entiers premiers entre eux.

## Étape clé
Se ramener à $a'b' = 30$ avec $\operatorname{pgcd}(a', b') = 1$ et $a' \leq b'$.

## Corrigé
Si $(a, b)$ convient, $a = 12a'$, $b = 12b'$ avec $a', b' \in \mathbb{N}^*$ premiers entre eux et $a' \leq b'$. Alors $ab = 12 \times 360$, donc $144\, a'b' = 4\,320$ et $a'b' = 30$.

Décompositions $30 = a'b'$ avec $a' \leq b'$ : $(1, 30)$, $(2, 15)$, $(3, 10)$, $(5, 6)$ ; dans chacune, $a'$ et $b'$ sont premiers entre eux car $30 = 2 \times 3 \times 5$ est sans facteur carré.

Réciproquement, pour ces couples, $\operatorname{pgcd}(a, b) = 12 \operatorname{pgcd}(a', b') = 12$ et $\operatorname{ppcm}(a, b) = ab / 12 = 12\, a'b' = 360$.

Les solutions sont $(12, 360)$, $(24, 180)$, $(36, 120)$, $(60, 72)$.

## Erreurs fréquentes
- Oublier la condition $\operatorname{pgcd}(a', b') = 1$ : ici elle est automatique, mais avec $\operatorname{ppcm} = 720$ on aurait $a'b' = 60$ et le couple $(2, 30)$ serait à exclure.
- Oublier la vérification réciproque.
