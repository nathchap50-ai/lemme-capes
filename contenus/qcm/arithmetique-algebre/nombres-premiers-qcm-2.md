---
id: nombres-premiers-qcm-2
notions: [nombres-premiers]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On veut savoir si $437$ est premier. Quelle affirmation est juste ?

## Choix
- [x] Il suffit de tester la divisibilité par $2, 3, 5, 7, 11, 13, 17, 19$.
  > Juste : $20^2 = 400 \leq 437 < 441 = 21^2$, donc il suffit de tester les premiers $p$ avec $p^2 \leq 437$, c'est-à-dire $p \leq 20$. On trouve d'ailleurs $437 = 19 \times 23$.
- [ ] Il suffit de tester jusqu'à $13$, car $13^2 = 169$.
  > Faux : on s'arrête au plus grand premier dont le carré est **inférieur ou égal** à $437$ ; $17^2 = 289$ et $19^2 = 361$ sont encore $\leq 437$.
- [ ] $437$ est premier, car il n'est divisible ni par $2, 3, 5, 7$ ni par $11$.
  > Faux : la liste des tests est incomplète, et $437 = 19 \times 23$.
- [ ] Il faut tester tous les premiers jusqu'à $218$.
  > Faux : ce n'est pas nécessaire ; si $437 = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq 437$.
