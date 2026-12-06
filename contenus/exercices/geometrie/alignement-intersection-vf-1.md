---
id: alignement-intersection-vf-1
type: vrai-faux
titre: "Deux droites non parallèles de l'espace"
notions: [alignement-intersection]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [non-paralleles-donc-secantes-espace]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans l'espace, deux droites qui ne sont pas parallèles sont sécantes.

## Indices
1. Le résultat est vrai dans le plan ; que change l'espace ?
2. Cherche deux arêtes d'un cube.

## Étape clé
Trouver deux droites qui ne sont pas dans un même plan.

## Corrigé
**Faux.** Dans un cube $ABCDEFGH$ (face $ABCD$ en bas, $E$ au-dessus de $A$, $G$ au-dessus de $C$), les droites $(AB)$ et $(CG)$ :
- ne sont pas parallèles, car $\overrightarrow{AB}$ est horizontal et $\overrightarrow{CG}$ vertical ;
- ne sont pas sécantes : $(CG)$ ne rencontre le plan $(ABC)$, qui contient $(AB)$, qu'au point $C$, et $C\notin(AB)$.

Elles sont non coplanaires. Dans le plan, en revanche, deux droites non parallèles sont toujours sécantes.

## Erreurs fréquentes
- Transposer à l'espace un résultat de géométrie plane.
- Affirmer que les droites ne se coupent pas en se fiant à la perspective, sans argument.
