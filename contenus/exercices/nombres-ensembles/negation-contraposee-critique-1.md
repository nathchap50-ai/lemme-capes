---
id: negation-contraposee-critique-1
type: critique
titre: "La réciproque démontrée à la place"
notions: [negation-contraposee]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [contraposee-reciproque]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On veut démontrer : « pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair ». Trouve la ligne fautive du raisonnement suivant, puis rédige une preuve correcte.

## Raisonnement
1. Soit $n$ un entier pair : $n = 2k$ avec $k \in \mathbb{Z}$.
2. Alors $n^2 = 4k^2 = 2(2k^2)$.
3. Donc $n^2$ est pair.
4. Ainsi, si $n^2$ est pair, alors $n$ est pair.

## Indices
1. Quelle implication les lignes 1 à 3 démontrent-elles ?
2. Est-ce celle de l'énoncé, sa réciproque ou sa contraposée ?
3. Raisonne par contraposée : suppose $n$ impair.

## Étape clé
Identifier l'hypothèse et la conclusion de ce qui a été démontré, et les comparer à l'énoncé.

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 démontrent « si $n$ est pair, alors $n^2$ est pair », qui est la **réciproque** de l'énoncé. Une implication et sa réciproque ne sont pas équivalentes.

**Preuve correcte, par contraposée.** Montrons « si $n$ est impair, alors $n^2$ est impair ». Soit $n = 2k + 1$ avec $k \in \mathbb{Z}$. Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair. La contraposée étant vraie, l'énoncé l'est aussi.

## Erreurs fréquentes
- Ne pas voir l'erreur parce que les calculs sont justes.
- Annoncer une preuve par l'absurde et rédiger en fait une contraposée, sans jamais utiliser l'hypothèse « $n^2$ pair ».
