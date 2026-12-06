---
id: angle-inscrit-angle-au-centre-calcul-1
type: calcul
titre: "Une corde vue sous un angle de 30°"
notions: [angle-inscrit-angle-au-centre]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [angle-inscrit-mauvais-arc]
reponse: '5'
origine: lemme
relecture: a-relire
---

## Énoncé
Un triangle $ABC$ est inscrit dans un cercle de centre $O$ et de rayon $5$, avec $\widehat{BAC}=30°$. Calcule $BC$.

## Indices
1. Quel angle au centre intercepte le même arc que $\widehat{BAC}$ ?
2. Quelle est la nature du triangle $OBC$ ?

## Étape clé
$\widehat{BOC}=2\widehat{BAC}=60°$ et $OB=OC$.

## Corrigé
L'angle inscrit $\widehat{BAC}$ et l'angle au centre $\widehat{BOC}$ interceptent le même arc $BC$ (celui qui ne contient pas $A$), donc $\widehat{BOC}=2\times 30°=60°$.

Le triangle $OBC$ est isocèle en $O$ ($OB=OC=5$) avec un angle au sommet de $60°$ : ses angles à la base valent $\frac{180°-60°}{2}=60°$, il est équilatéral. Donc $BC=5$.

C'est un cas de la loi des sinus : $BC=2R\sin\widehat A=2\times 5\times\frac12=5$.

## Erreurs fréquentes
- Prendre $\widehat{BOC}=15°$, en divisant au lieu de multiplier par $2$.
- Oublier de justifier que l'angle au centre intercepte le même arc.
