---
id: probabilites-totales-critique-1
type: critique
titre: "Pièces défectueuses de deux machines"
notions: [probabilites-totales]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [probabilites-totales-sans-poids]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Une usine produit des pièces avec deux machines : $M_1$ fabrique $60\,\%$ des pièces, dont $3\,\%$ sont défectueuses ; $M_2$ fabrique les autres, dont $5\,\%$ sont défectueuses. On choisit une pièce au hasard et on note $D$ l'événement « la pièce est défectueuse ». Trouve la ligne fautive.

## Raisonnement
1. Les événements $M_1$ et $M_2$ forment un système complet, de probabilités non nulles.
2. Par la formule des probabilités totales, $P(D)=P_{M_1}(D)+P_{M_2}(D)$.
3. Donc $P(D)=0{,}03+0{,}05=0{,}08$.

## Indices
1. Si les deux machines avaient chacune $80\,\%$ de pièces défectueuses, que donnerait la ligne 2 ?
2. Rappelle la formule exacte.

## Étape clé
Chaque probabilité conditionnelle doit être pondérée par la probabilité de l'événement conditionnant.

## Corrigé
**La ligne 2 est fausse** : la formule des probabilités totales s'écrit $P(D)=P(M_1)P_{M_1}(D)+P(M_2)P_{M_2}(D)$. Ici $P(M_2)=1-0{,}6=0{,}4$, donc
$$
P(D)=0{,}6\times 0{,}03+0{,}4\times 0{,}05=0{,}018+0{,}020=0{,}038.
$$
Le résultat est bien compris entre $0{,}03$ et $0{,}05$ : c'est une moyenne pondérée des taux de défaut.

## Erreurs fréquentes
- Ne pas remarquer que la ligne 2 donnerait $1{,}6$ avec deux taux de $80\,\%$ : un contrôle de vraisemblance aurait suffi.
