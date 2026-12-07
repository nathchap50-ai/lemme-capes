---
id: barycentres-calcul-1
type: calcul
titre: "Coordonnées d'un barycentre, relation de Leibniz et ligne de niveau"
notions: [barycentres]
geste: appliquer
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [barycentre-sans-diviser]
reponse: '\left(\frac{7}{2}\,;\,-1\right)\ ;\ \text{cercle de centre } G \text{ et de rayon } 3'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Dans un repère, $A(1,2)$, $B(4,-1)$ et $C(0,5)$. Justifie l'existence du barycentre $G$ de $(A,2)$, $(B,3)$, $(C,-1)$ et calcule ses coordonnées.
2. Le repère est orthonormé. Démontre que, pour tout point $M$, $\sum_i \lambda_i MA_i^2 = \Lambda\, MG^2 + \sum_i \lambda_i GA_i^2$ (relation de Leibniz, $\Lambda$ somme des poids). Déduis-en l'ensemble des points $M$ tels que $2MA^2 + 3MB^2 - MC^2 = 19$.

## Indices
1. Vérifie la somme des poids.
2. Les coordonnées de $G$ sont les moyennes pondérées des coordonnées.
3. Écris $\overrightarrow{MA_i} = \overrightarrow{MG} + \overrightarrow{GA_i}$ et développe le carré scalaire : le terme croisé fait apparaître $\sum_i \lambda_i \overrightarrow{GA_i}$.

## Étape clé
Somme des poids : $2+3-1=4\neq 0$.

## Corrigé
**1.** La somme des poids vaut $4\neq 0$ : $G$ existe. En prenant pour origine celle du repère, $\overrightarrow{OG}=\frac14\left(2\overrightarrow{OA}+3\overrightarrow{OB}-\overrightarrow{OC}\right)$, donc
$$
x_G=\frac{2\times 1+3\times 4-1\times 0}{4}=\frac{14}{4}=\frac72,\qquad y_G=\frac{2\times 2+3\times(-1)-1\times 5}{4}=\frac{-4}{4}=-1.
$$
$G\left(\frac72,-1\right)$.

**2.** Pour tout $i$, $MA_i^2 = \left\|\overrightarrow{MG} + \overrightarrow{GA_i}\right\|^2 = MG^2 + 2\,\overrightarrow{MG} \cdot \overrightarrow{GA_i} + GA_i^2$. En multipliant par $\lambda_i$ et en sommant,
$$
\sum_i \lambda_i MA_i^2 = \Lambda\, MG^2 + 2\,\overrightarrow{MG} \cdot \Big(\sum_i \lambda_i \overrightarrow{GA_i}\Big) + \sum_i \lambda_i GA_i^2 = \Lambda\, MG^2 + \sum_i \lambda_i GA_i^2,
$$
car $\sum_i \lambda_i \overrightarrow{GA_i} = \vec 0$ par définition de $G$. Ici $GA^2 = \frac{25}{4} + 9 = \frac{61}{4}$, $GB^2 = \frac14$, $GC^2 = \frac{49}{4} + 36 = \frac{193}{4}$, d'où $\sum_i \lambda_i GA_i^2 = \frac{122 + 3 - 193}{4} = -17$ et
$$
2MA^2 + 3MB^2 - MC^2 = 4\,MG^2 - 17.
$$
L'égalité $4\,MG^2 - 17 = 19$ équivaut à $MG^2 = 9$ : l'ensemble cherché est le cercle de centre $G\left(\frac72, -1\right)$ et de rayon $3$. Contrôle avec $M\left(\frac{13}{2}, -1\right)$ : $2 \times \frac{157}{4} + 3 \times \frac{25}{4} - \frac{313}{4} = \frac{76}{4} = 19$.

## Erreurs fréquentes
- Diviser par $3$ (le nombre de points) ou par $6$ (la somme des valeurs absolues des poids).
- Oublier le signe du poids négatif.
