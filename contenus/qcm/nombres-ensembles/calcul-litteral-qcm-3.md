---
id: calcul-litteral-qcm-3
notions: [calcul-litteral]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [exemples-prouvent-identite, carre-somme-somme-carres]
origine: lemme
relecture: a-relire
---

## Question
Programme de calcul : « choisir un nombre, lui ajouter $3$, élever le résultat au carré, puis soustraire le carré du nombre de départ ». Quelles affirmations sont justes ?

## Choix
- [x] Pour un nombre de départ $x$, le résultat est $6x + 9$.
  > $(x + 3)^2 - x^2 = x^2 + 6x + 9 - x^2 = 6x + 9$.
- [ ] Le résultat vaut toujours $9$.
  > C'est ce qu'on obtient en écrivant à tort $(x + 3)^2 = x^2 + 9$. Pour $x = 1$, le programme donne $16 - 1 = 15$.
- [x] Si le nombre de départ est un entier, le résultat est un entier impair.
  > $6x + 9 = 2(3x + 4) + 1$ avec $3x + 4$ entier.
- [ ] Vérifier le programme sur les entiers de $1$ à $10$ prouve qu'il donne toujours un multiple de $3$.
  > Le résultat est bien toujours un multiple de $3$ pour $x$ entier ($6x + 9 = 3(2x + 3)$), mais des essais ne le prouvent pas : seul le calcul littéral le fait.
