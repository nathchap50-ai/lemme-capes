---
id: ordre-element-lagrange-vf-1
type: vrai-faux
titre: "Produit de deux éléments d'ordre 2"
notions: [groupe-symetrique, ordre-element-lagrange]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [ppcm-cycles-non-disjoints]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un groupe fini, si $x$ et $y$ sont d'ordre $2$, alors $xy$ est d'ordre $1$ ou $2$.

## Indices
1. Si le groupe est abélien, que vaut $(xy)^2$ ?
2. Cherche un contre-exemple dans un groupe non abélien, par exemple $S_3$.
3. Calcule $(1\ 2)(2\ 3)$.

## Étape clé
Dans un groupe non commutatif, $(xy)^2 = xyxy$ ne se simplifie pas en $x^2y^2$.

## Corrigé
**Faux.** Dans $S_3$, $x = (1\ 2)$ et $y = (2\ 3)$ sont d'ordre $2$. On a $xy = (1\ 2)(2\ 3) = (1\ 2\ 3)$ (composition de droite à gauche : $3 \mapsto 2 \mapsto 1$, $1 \mapsto 1 \mapsto 2$, $2 \mapsto 3 \mapsto 3$), qui est d'ordre $3$.

L'énoncé est vrai dans un groupe abélien : $(xy)^2 = x^2y^2 = e$.
