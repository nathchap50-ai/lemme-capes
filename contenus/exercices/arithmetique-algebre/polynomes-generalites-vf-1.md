---
id: polynomes-generalites-vf-1
type: vrai-faux
titre: "Intégrité de R[X]"
notions: [polynomes-generalites]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous $P, Q, R \in \mathbb{R}[X]$ avec $P \neq 0$, si $PQ = PR$, alors $Q = R$.

## Indices
1. Écris $P(Q - R) = 0$.
2. Utilise la formule du degré d'un produit.

## Étape clé
$\mathbb{R}[X]$ est intègre : un produit de deux polynômes non nuls est non nul.

## Corrigé
**Vrai.** $PQ = PR$ s'écrit $P(Q - R) = 0$. Si $Q - R \neq 0$, alors $\deg(P(Q - R)) = \deg P + \deg(Q - R) \geq 0$, donc $P(Q - R) \neq 0$ : contradiction. Ainsi $Q = R$.

L'argument repose sur l'intégrité de $\mathbb{R}$ (le produit des coefficients dominants est non nul). Dans $\mathcal{M}_2(\mathbb{R})$, la simplification est fausse.
