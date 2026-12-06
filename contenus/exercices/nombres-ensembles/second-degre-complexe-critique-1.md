---
id: second-degre-complexe-critique-1
type: critique
titre: "La seconde solution par conjugaison"
notions: [second-degre-complexe]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [solutions-toujours-conjuguees]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout $z^2 + (1 - i)z - i = 0$ dans $\mathbb{C}$. Trouve la ligne fautive et corrige.

## Raisonnement
1. On cherche les solutions de $z^2 + (1 - i)z - i = 0$.
2. Pour $z = i$ : $i^2 + (1 - i)i - i = -1 + i + 1 - i = 0$, donc $i$ est solution.
3. Les solutions d'une équation du second degré sont conjuguées, donc l'autre solution est $-i$.
4. L'ensemble des solutions est $\{i, -i\}$.

## Indices
1. Vérifie si $-i$ est solution.
2. Les coefficients sont-ils réels ?
3. Utilise le produit des solutions.

## Étape clé
Le produit des solutions vaut $\frac{c}{a} = -i$, quelle que soit la nature des coefficients.

## Corrigé
**La ligne 3 est fausse.** La propriété « si $z$ est solution, $\bar{z}$ aussi » demande des coefficients réels ; ici $1 - i$ et $-i$ ne le sont pas. D'ailleurs $(-i)^2 + (1 - i)(-i) - i = -1 - i - 1 - i = -2 - 2i \neq 0$.

Le produit des solutions vaut $\frac{c}{a} = -i$, donc l'autre solution est $\frac{-i}{i} = -1$. Vérification : $1 - (1 - i) - i = 0$. On peut aussi utiliser la somme : $-\frac{b}{a} = -1 + i$, et $-1 + i - i = -1$.

L'ensemble des solutions est $\{i, -1\}$.

## Erreurs fréquentes
- Accuser la ligne 2 : le calcul est juste.
- Recalculer tout le discriminant alors qu'une solution est connue : la somme ou le produit suffit.
