---
id: raisonnement-par-recurrence-qcm-1
notions: [raisonnement-par-recurrence]
geste: rappeler
difficulte: 1
duree: 2
confusions: [heredite-pour-tout-n]
origine: lemme
relecture: a-relire
---

## Question
On veut démontrer par récurrence que $P(n)$ est vraie pour tout $n \geq 1$. Quelle rédaction de l'hérédité est correcte ?

## Choix
- [x] « Soit $n \geq 1$ un entier tel que $P(n)$ soit vraie. Montrons $P(n+1)$. »
  > On fixe un entier et on fait l'hypothèse pour cet entier seulement.
- [ ] « Supposons $P(n)$ vraie pour tout $n \geq 1$. Montrons $P(n+1)$. »
  > C'est supposer la conclusion : le raisonnement devient circulaire.
- [ ] « Supposons $P(n)$ vraie. On vérifie que $P(2)$, $P(3)$ et $P(4)$ sont vraies, et ainsi de suite. »
  > Quelques vérifications ne remplacent pas une hérédité valable pour tout $n$.
- [ ] « Soit $n \geq 1$. Montrons que $P(n+1)$ implique $P(n)$. »
  > C'est l'implication réciproque : elle ne permet pas de propager la propriété vers les grands entiers.
