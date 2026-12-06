---
id: transformations-du-plan-calcul-1
type: calcul
titre: "Image d'un point par un quart de tour"
notions: [transformations-du-plan]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: '(-1\,;\,3)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé direct, détermine les coordonnées de l'image du point $A(3,1)$ par la rotation de centre $O$ et d'angle $\frac\pi2$ (sens direct).

## Indices
1. Le quart de tour direct envoie $\vec\imath$ sur $\vec\jmath$ et $\vec\jmath$ sur $-\vec\imath$.
2. Tu peux aussi utiliser les complexes : multiplier par $i$.

## Étape clé
$(x,y)\mapsto(-y,x)$.

## Corrigé
La rotation de centre $O$ et d'angle $\frac\pi2$ est linéaire et envoie $\vec\imath$ sur $\vec\jmath$ et $\vec\jmath$ sur $-\vec\imath$, donc $x\vec\imath+y\vec\jmath\mapsto x\vec\jmath-y\vec\imath$, soit $(x,y)\mapsto(-y,x)$. L'image de $A(3,1)$ est $A'(-1,3)$.

Vérification : $OA'=\sqrt{10}=OA$ et $\overrightarrow{OA}\cdot\overrightarrow{OA'}=-3+3=0$ ; en complexes, $i(3+i)=-1+3i$.

## Erreurs fréquentes
- Écrire $(y,-x)$, qui correspond au quart de tour indirect.
- Oublier de vérifier l'égalité des distances au centre et l'angle.
