---
id: propriete-archimede-partie-entiere-critique-1
type: critique
titre: "Une preuve circulaire de la propriété d'Archimède"
notions: [propriete-archimede-partie-entiere]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une présentation axiomatique de $\mathbb{R}$ (corps totalement ordonné vérifiant l'axiome de la borne supérieure), un candidat démontre la propriété d'Archimède ainsi. Trouve la ligne fautive et propose une preuve correcte.

## Raisonnement
1. Soient $x > 0$ et $y$ deux réels.
2. Posons $n = \left\lfloor \frac{y}{x} \right\rfloor + 1$.
3. Alors $n > \frac{y}{x}$.
4. Comme $x > 0$, $nx > y$.

## Indices
1. Comment démontre-t-on l'existence de la partie entière d'un réel ?
2. L'entier $n$ de la ligne 2 est-il forcément dans $\mathbb{N}$ ?
3. Pour une preuve correcte, raisonne par l'absurde avec la borne supérieure de $\{kx \mid k \in \mathbb{N}\}$.

## Étape clé
Repérer le cercle vicieux : l'existence de $\lfloor \cdot \rfloor$ repose sur la propriété d'Archimède.

## Corrigé
**La ligne 2 est fautive**, pour deux raisons. D'abord, l'existence de la partie entière se démontre à l'aide de la propriété d'Archimède : l'utiliser ici est circulaire. Ensuite, $n$ peut être négatif (si $y < -x$), alors que l'énoncé demande $n \in \mathbb{N}$ ; on pourrait corriger ce second point en prenant $\max(n, 0)$, mais pas le premier.

**Preuve correcte.** Supposons par l'absurde que $kx \leq y$ pour tout $k \in \mathbb{N}$. L'ensemble $A = \{kx \mid k \in \mathbb{N}\}$ est non vide et majoré par $y$ : il a une borne supérieure $M$. Comme $x > 0$, $M - x$ n'est pas un majorant de $A$ : il existe $k \in \mathbb{N}$ tel que $kx > M - x$. Alors $(k + 1)x > M$ avec $(k + 1)x \in A$, ce qui contredit la définition de $M$.

## Erreurs fréquentes
- Ne voir que le problème de signe de $n$ et pas la circularité.
- Accuser la ligne 4 : multiplier par $x > 0$ conserve bien l'inégalité.
