---
id: groupes-sous-groupes-vf-1
type: vrai-faux
titre: "Tous les éléments sont leur propre inverse"
notions: [groupes-sous-groupes]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [inverse-produit-ordre-groupe]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $G$ un groupe de neutre $e$ tel que $x^2 = e$ pour tout $x \in G$. Vrai ou faux : $G$ est abélien.

## Indices
1. Que vaut $x^{-1}$ pour tout $x$ ?
2. Applique-le à $x$, à $y$ et à $xy$.
3. Rappelle-toi que $(xy)^{-1} = y^{-1}x^{-1}$.

## Étape clé
Écrire $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.

## Corrigé
**Vrai.** Pour tout $x \in G$, $x^2 = e$ signifie $x^{-1} = x$. Soit $x, y \in G$. Alors
$$
xy = (xy)^{-1} = y^{-1}x^{-1} = yx.
$$
Exemple : le sous-groupe $\{I_2, -I_2, \operatorname{diag}(1, -1), \operatorname{diag}(-1, 1)\}$ de $GL_2(\mathbb{R})$, dont tous les éléments ont pour carré $I_2$. (Plus loin : $(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar 1, \bar 3, \bar 5, \bar 7\}$.)
