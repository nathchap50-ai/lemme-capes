---
id: angle-inscrit-angle-au-centre-calcul-1
type: calcul
titre: "Une corde vue sous un angle de 30°, puis la loi des sinus"
notions: [angle-inscrit-angle-au-centre]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [angle-inscrit-mauvais-arc]
reponse: '5\ ;\ BC = 2R\sin\widehat{A}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Un triangle $ABC$ est inscrit dans un cercle de centre $O$ et de rayon $5$, avec $\widehat{BAC}=30°$. Calcule $BC$.
2. Démontre que, pour tout triangle $ABC$ inscrit dans un cercle de rayon $R$, $BC = 2R\sin\widehat{A}$, en distinguant selon que l'angle $\widehat{A}$ est aigu, droit ou obtus. Déduis-en la loi des sinus $\dfrac{BC}{\sin\widehat A} = \dfrac{CA}{\sin\widehat B} = \dfrac{AB}{\sin\widehat C}$.

## Indices
1. Quel angle au centre intercepte le même arc que $\widehat{BAC}$ ?
2. Quelle est la nature du triangle $OBC$ ?
3. Avec $I$ milieu de $[BC]$, le triangle $OIB$ est rectangle en $I$ et $BI = R\sin\widehat{IOB}$. Relie $\widehat{IOB}$ à $\widehat{A}$ dans chaque cas.

## Étape clé
$\widehat{BOC}=2\widehat{BAC}=60°$ et $OB=OC$.

## Corrigé
**1.** L'angle inscrit $\widehat{BAC}$ et l'angle au centre $\widehat{BOC}$ interceptent le même arc $BC$ (celui qui ne contient pas $A$), donc $\widehat{BOC}=2\times 30°=60°$.

Le triangle $OBC$ est isocèle en $O$ ($OB=OC=5$) avec un angle au sommet de $60°$ : ses angles à la base valent $\frac{180°-60°}{2}=60°$, il est équilatéral. Donc $BC=5$.

C'est un cas de la loi des sinus, établie à la question 2 : $BC=2R\sin\widehat A=2\times 5\times\frac12=5$.

**2.** Soit $I$ le milieu de $[BC]$. Si $\widehat{A}$ est droit, $[BC]$ est un diamètre et $BC = 2R = 2R\sin\widehat A$. Sinon, le triangle $OBC$ est isocèle en $O$ et non aplati, la médiane $(OI)$ est aussi bissectrice et hauteur, et $BC = 2\,BI = 2R\sin\frac{\widehat{BOC}}{2}$.
- Si $\widehat A$ est aigu, $A$ et $O$ sont du même côté de $(BC)$ et $\widehat{BOC} = 2\widehat A$ : $BC = 2R\sin\widehat A$.
- Si $\widehat A$ est obtus, $A$ et $O$ sont de part et d'autre de $(BC)$ et $\widehat A = \pi - \frac12\widehat{BOC}$, soit $\frac{\widehat{BOC}}{2} = \pi - \widehat A$ : $BC = 2R\sin(\pi - \widehat A) = 2R\sin\widehat A$.
En appliquant ce résultat aux trois sommets, $\frac{BC}{\sin\widehat A} = \frac{CA}{\sin\widehat B} = \frac{AB}{\sin\widehat C} = 2R$.

## Erreurs fréquentes
- Prendre $\widehat{BOC}=15°$, en divisant au lieu de multiplier par $2$.
- Oublier de justifier que l'angle au centre intercepte le même arc.
