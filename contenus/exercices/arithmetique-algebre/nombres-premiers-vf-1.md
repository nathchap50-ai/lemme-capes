---
id: nombres-premiers-vf-1
type: vrai-faux
titre: "Le polynôme d'Euler"
notions: [nombres-premiers]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On constate que $n^2 + n + 41$ est premier pour $n = 0, 1, 2, \dots, 10$. Vrai ou faux : $n^2 + n + 41$ est premier pour tout $n \in \mathbb{N}$.

## Indices
1. Une vérification sur de nombreux cas ne prouve rien : cherche un $n$ qui fait apparaître un facteur évident.
2. Pour quelle valeur de $n$ les trois termes $n^2$, $n$ et $41$ ont-ils un facteur commun ?
3. Essaie $n = 40$ ou $n = 41$.

## Étape clé
Choisir $n$ pour que l'expression se factorise : avec $n = 41$, chaque terme est multiple de $41$.

## Corrigé
**Faux.** Pour $n = 40$ : $40^2 + 40 + 41 = 40 \times 41 + 41 = 41 \times 41 = 41^2$, qui n'est pas premier.

On peut aussi prendre $n = 41$ : $41^2 + 41 + 41 = 41 \times 43$.

Une propriété vérifiée sur des milliers de valeurs reste une conjecture tant qu'elle n'est pas démontrée ; un seul contre-exemple suffit à la réfuter.

## Erreurs fréquentes
- Conclure « vrai » après avoir testé quelques valeurs : c'est un raisonnement inductif, pas une preuve.
