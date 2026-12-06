---
id: equiprobabilite-critique-1
type: critique
titre: "Le raisonnement de d'Alembert"
notions: [equiprobabilite, experience-aleatoire]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [univers-non-equiprobable]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On lance au plus deux fois une pièce équilibrée, en s'arrêtant dès qu'on obtient pile. On cherche la probabilité d'obtenir pile. Le raisonnement ci-dessous, attribué à d'Alembert, aboutit à $\frac23$. Trouve la ligne fautive et donne la bonne valeur.

## Raisonnement
1. Si le premier lancer donne pile, on s'arrête : issue $P$.
2. Sinon on relance : issues $FP$ et $FF$. L'univers est donc $\{P,FP,FF\}$.
3. Ces trois issues ont la même probabilité.
4. Deux issues sur trois contiennent pile, donc la probabilité cherchée est $\frac23$.

## Indices
1. L'univers de la ligne 2 est correct. Est-il raisonnable que $P$ et $FP$ aient la même probabilité ?
2. Imagine que l'on fasse toujours les deux lancers, même après un pile : à quels couples correspond l'issue $P$ ?

## Étape clé
L'équiprobabilité ne se décrète pas : elle se justifie par une symétrie. Ici, l'issue $P$ regroupe les deux couples $PP$ et $PF$ de l'univers symétrique $\{P,F\}^2$.

## Corrigé
**La ligne 3 est fausse.** L'univers $\{P,FP,FF\}$ décrit bien les issues possibles, mais rien ne justifie qu'elles soient équiprobables. En effectuant fictivement les deux lancers dans tous les cas, on obtient l'univers $\{P,F\}^2$ dont les $4$ couples sont équiprobables ; l'issue $P$ correspond aux couples $PP$ et $PF$, l'issue $FP$ au couple $FP$ et $FF$ au couple $FF$. Ainsi
$$
P(P)=\frac12,\qquad P(FP)=\frac14,\qquad P(FF)=\frac14,
$$
et la probabilité d'obtenir pile vaut $\frac12+\frac14=\frac34=1-P(FF)$.

## Erreurs fréquentes
- Placer l'erreur en ligne 2 : on peut très bien prendre un univers à trois issues, à condition de ne pas les déclarer équiprobables.
