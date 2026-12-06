---
id: barycentres-calcul-1
type: calcul
titre: "Coordonnées d'un barycentre"
notions: [barycentres]
geste: appliquer
difficulte: 1
duree: 6
profils: [capes-ext-bac3-2027]
confusions: [barycentre-sans-diviser]
reponse: '\left(\frac{7}{2}\,;\,-1\right)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère, $A(1,2)$, $B(4,-1)$ et $C(0,5)$. Justifie l'existence du barycentre $G$ de $(A,2)$, $(B,3)$, $(C,-1)$ et calcule ses coordonnées.

## Indices
1. Vérifie la somme des poids.
2. Les coordonnées de $G$ sont les moyennes pondérées des coordonnées.

## Étape clé
Somme des poids : $2+3-1=4\neq 0$.

## Corrigé
La somme des poids vaut $4\neq 0$ : $G$ existe. En prenant pour origine celle du repère, $\overrightarrow{OG}=\frac14\left(2\overrightarrow{OA}+3\overrightarrow{OB}-\overrightarrow{OC}\right)$, donc
$$
x_G=\frac{2\times 1+3\times 4-1\times 0}{4}=\frac{14}{4}=\frac72,\qquad y_G=\frac{2\times 2+3\times(-1)-1\times 5}{4}=\frac{-4}{4}=-1.
$$
$G\left(\frac72,-1\right)$.

## Erreurs fréquentes
- Diviser par $3$ (le nombre de points) ou par $6$ (la somme des valeurs absolues des poids).
- Oublier le signe du poids négatif.
