---
id: pgcd-ppcm-vf-1
type: vrai-faux
titre: "PGCD d'un produit"
notions: [pgcd-ppcm]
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
Vrai ou faux : pour tous $a, b, c \in \mathbb{N}^*$, $\operatorname{pgcd}(a, bc) = \operatorname{pgcd}(a, b) \times \operatorname{pgcd}(a, c)$.

## Indices
1. Essaie des petits nombres égaux.
2. Prends $a = b = c$.
3. Pour quelle hypothèse supplémentaire la formule devient-elle vraie ?

## Étape clé
Tester un cas où $b$ et $c$ partagent un facteur avec $a$ : le facteur est alors compté deux fois à droite.

## Corrigé
**Faux.** Avec $a = b = c = 2$ : $\operatorname{pgcd}(2, 4) = 2$, alors que $\operatorname{pgcd}(2, 2) \times \operatorname{pgcd}(2, 2) = 4$.

Avec les valuations : pour un premier $p$, à gauche l'exposant est $\min(v_p(a), v_p(b) + v_p(c))$, à droite $\min(v_p(a), v_p(b)) + \min(v_p(a), v_p(c))$. Ces deux nombres diffèrent dès que $v_p(b)$ et $v_p(c)$ sont tous deux non nuls et que leur somme dépasse $v_p(a)$.

La formule est vraie si $b$ et $c$ sont premiers entre eux : alors pour chaque $p$, l'une des valuations $v_p(b)$, $v_p(c)$ est nulle et les deux exposants coïncident.
