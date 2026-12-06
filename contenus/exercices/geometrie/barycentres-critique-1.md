---
id: barycentres-critique-1
type: critique
titre: "Une associativité mal appliquée"
notions: [barycentres]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [barycentre-poids-total-nul]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
$A$, $B$, $C$ sont trois points non alignés et $G$ le barycentre de $(A,1)$, $(B,-1)$, $(C,2)$. Un élève cherche à placer $G$. Trouve la ligne fautive, puis place $G$ correctement.

## Raisonnement
1. La somme des poids vaut $1-1+2=2\neq 0$, donc $G$ existe.
2. Soit $H$ le barycentre de $(A,1)$, $(B,-1)$.
3. Par associativité, $G$ est le barycentre de $(H,0)$, $(C,2)$, donc $G=C$.

## Indices
1. Le point $H$ existe-t-il ?
2. Regroupe plutôt $B$ et $C$.

## Étape clé
L'associativité exige un sous-système de poids total non nul.

## Corrigé
La ligne 1 est juste. **La ligne 2 est fausse** : le sous-système $(A,1)$, $(B,-1)$ a un poids total nul, donc pas de barycentre ; la ligne 3 n'a pas de sens. D'ailleurs $G=C$ est faux : $\overrightarrow{CA}-\overrightarrow{CB}+2\overrightarrow{CC}=\overrightarrow{BA}\neq\vec 0$.

Correction : $(B,-1)$, $(C,2)$ a pour poids total $1$ ; son barycentre $K$ vérifie $-\overrightarrow{KB}+2\overrightarrow{KC}=\vec 0$, soit $\overrightarrow{BK}=2\overrightarrow{BC}$ : $K$ est le symétrique de $B$ par rapport à $C$. Par associativité, $G$ est le barycentre de $(A,1)$, $(K,1)$ : c'est le milieu de $[AK]$. Directement, $\overrightarrow{AG}=\frac{-\overrightarrow{AB}+2\overrightarrow{AC}}{2}=\overrightarrow{AC}-\frac12\overrightarrow{AB}$.

## Erreurs fréquentes
- Placer l'erreur en ligne 3 seulement : c'est la définition de $H$ qui est impossible.
- Oublier, dans la correction, d'affecter à $K$ le poids total $1$ de son sous-système.
