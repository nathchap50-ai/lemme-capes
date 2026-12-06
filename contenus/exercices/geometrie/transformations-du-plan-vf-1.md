---
id: transformations-du-plan-vf-1
type: vrai-faux
titre: "La composée de deux rotations"
notions: [transformations-du-plan]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [composee-rotations-toujours-rotation]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : la composée de deux rotations du plan est une rotation (on compte l'identité comme rotation d'angle nul).

## Indices
1. Prends deux rotations de centres distincts et d'angles opposés.
2. Utilise l'écriture complexe $z\mapsto\omega+e^{i\theta}(z-\omega)$.

## Étape clé
Rotation de centre $0$ d'angle $\frac\pi2$, puis rotation de centre $1$ d'angle $-\frac\pi2$.

## Corrigé
**Faux.** Soit $r_1:z\mapsto iz$ (centre $0$, angle $\frac\pi2$) et $r_2:z\mapsto 1-i(z-1)$ (centre $1$, angle $-\frac\pi2$). Alors
$$
r_2\circ r_1(z)=1-i(iz-1)=1+z+i,
$$
c'est-à-dire $z\mapsto z+(1+i)$ : la translation de vecteur d'affixe $1+i$, qui n'a aucun point fixe et n'est donc pas une rotation.

En général, la composée de deux rotations d'angles $\theta$ et $\theta'$ est une rotation d'angle $\theta+\theta'$ si $\theta+\theta'\not\equiv 0\pmod{2\pi}$, et une translation sinon.

## Erreurs fréquentes
- Additionner les angles et en déduire une « rotation d'angle nul », c'est-à-dire l'identité, sans regarder les centres.
- Composer dans le mauvais ordre : ici l'ordre ne change pas la nature, mais il change le vecteur de la translation.
