---
id: quantificateurs-critique-1
type: critique
titre: "Un majorant qui dépend de n"
notions: [quantificateurs]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [inversion-quantificateurs]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant « démontre » que toute suite réelle $(u_n)$ est majorée. Trouve la ligne fautive.

## Raisonnement
1. Soit $n \in \mathbb{N}$.
2. Posons $M = u_n$. Alors $u_n \leq M$.
3. Donc il existe $M \in \mathbb{R}$ tel que, pour tout $n \in \mathbb{N}$, $u_n \leq M$.
4. Ainsi $(u_n)$ est majorée.

## Indices
1. Le réel $M$ de la ligne 2 dépend-il de $n$ ?
2. Qu'ont réellement démontré les lignes 1 et 2, avec des quantificateurs ?
3. Pense à la suite $u_n = n$.

## Étape clé
Distinguer $\forall n,\ \exists M,\ u_n \leq M$ (toujours vrai) et $\exists M,\ \forall n,\ u_n \leq M$ (définition de « majorée »).

## Corrigé
**La ligne 3 est fausse.** Les lignes 1 et 2 démontrent $\forall n \in \mathbb{N},\ \exists M \in \mathbb{R},\ u_n \leq M$, où $M = u_n$ dépend de $n$ : c'est vrai pour toute suite et sans intérêt. La ligne 3 affirme $\exists M,\ \forall n,\ u_n \leq M$, où un même $M$ doit convenir pour tous les $n$. On ne peut pas échanger $\forall$ et $\exists$.

Contre-exemple au résultat : $u_n = n$ n'est pas majorée (pour tout $M$, l'entier $n = \lfloor M \rfloor + 1$, ou $0$ si $M < 0$, vérifie $u_n > M$).

## Erreurs fréquentes
- Accuser la ligne 2, qui est juste pour $n$ fixé.
