---
id: nombres-premiers-qcm-3
notions: [nombres-premiers]
geste: rediger-preuve
difficulte: 2
duree: 3
confusions: [euclide-produit-plus-un-premier]
origine: lemme
relecture: a-relire
---

## Question
Soit $p_1, \dots, p_k$ des nombres premiers distincts et $N = p_1 p_2 \cdots p_k + 1$. Quelles affirmations sont justes ?

## Choix
- [ ] $N$ est premier.
  > Faux : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$.
- [x] $N$ admet au moins un diviseur premier.
  > Juste : $N \geq 3$, et tout entier $\geq 2$ a un diviseur premier (son plus petit diviseur $\geq 2$).
- [x] Aucun $p_i$ ne divise $N$.
  > Juste : si $p_i \mid N$, comme $p_i \mid p_1 \cdots p_k$, on aurait $p_i \mid 1$.
- [ ] $N$ est divisible par $p_k + 1$.
  > Faux : rien ne le justifie. Avec $p_1 = 2$ et $p_2 = 3$, $N = 7$ n'est pas divisible par $4$.
