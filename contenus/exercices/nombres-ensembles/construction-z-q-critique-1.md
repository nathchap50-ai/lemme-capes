---
id: construction-z-q-critique-1
type: critique
titre: "Une transitivité sans dénominateur non nul"
notions: [construction-z-q]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
ligne_fautive: 5
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\mathbb{Z} \times \mathbb{Z}$ (on n'exclut pas le second terme nul), on définit $(p, q) \sim (p', q') \iff pq' = p'q$. Un étudiant affirme que cette relation est transitive. Trouve la ligne fautive, puis montre que la relation n'est pas transitive.

## Raisonnement
1. Soient $(p, q)$, $(p', q')$, $(p'', q'')$ avec $(p, q) \sim (p', q')$ et $(p', q') \sim (p'', q'')$.
2. On a $pq' = p'q$ et $p'q'' = p''q'$.
3. En multipliant la première égalité par $q''$ : $pq'q'' = p'qq''$.
4. Avec la seconde égalité, $p'q''q = p''q'q$, donc $pq'q'' = p''qq'$.
5. En simplifiant par $q'$ : $pq'' = p''q$.
6. Donc $(p, q) \sim (p'', q'')$.

## Indices
1. Quelle hypothèse faut-il pour simplifier un produit par un entier ?
2. Que se passe-t-il si $(p', q') = (0, 0)$ ?
3. Essaie $(1, 1)$, $(0, 0)$ et $(2, 1)$.

## Étape clé
La simplification par $q'$ n'est permise que si $q' \neq 0$ (intégrité de $\mathbb{Z}$) ; c'est précisément ce qu'assure le choix de $\mathbb{Z} \times \mathbb{Z}^*$.

## Corrigé
**La ligne 5 est fausse.** On ne peut simplifier $pq'q'' = p''qq'$ par $q'$ que si $q' \neq 0$, ce qui n'est pas supposé ici.

**Contre-exemple.** $(1, 1) \sim (0, 0)$ car $1 \times 0 = 0 \times 1$, et $(0, 0) \sim (2, 1)$ car $0 \times 1 = 2 \times 0$. Mais $(1, 1) \not\sim (2, 1)$, car $1 \times 1 \neq 2 \times 1$. La relation n'est pas transitive.

Sur $\mathbb{Z} \times \mathbb{Z}^*$, le même raisonnement est correct : $q' \neq 0$, et $\mathbb{Z}$ est intègre, donc $q'(pq'' - p''q) = 0$ entraîne $pq'' = p''q$.

## Erreurs fréquentes
- Accuser la ligne 4 : c'est un calcul juste, qui utilise la commutativité.
- Chercher un contre-exemple sans le couple $(0, 0)$ : c'est lui qui sert d'intermédiaire. Si on l'exclut seul, la relation redevient transitive, mais les couples $(p, 0)$ forment une classe à part qui ne représente aucun quotient ; d'où le choix de $\mathbb{Z} \times \mathbb{Z}^*$.
