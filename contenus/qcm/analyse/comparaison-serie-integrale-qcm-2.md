---
id: comparaison-serie-integrale-qcm-2
notions: [comparaison-serie-integrale]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On note $H_n=\sum_{k=1}^{n}\frac1k$ pour $n\geq1$. Coche les affirmations exactes.

## Choix
- [x] $\ln(n+1)\leq H_n\leq1+\ln n$.
  > Juste : comparaison série-intégrale avec $t\mapsto\frac1t$, continue, positive et décroissante sur $[1,+\infty[$.
- [x] $H_n\sim\ln n$.
  > Juste : diviser l'encadrement par $\ln n$ (pour $n\geq2$) et utiliser $\frac{\ln(n+1)}{\ln n}\to1$.
- [ ] $H_n-\ln n\to0$.
  > Faux : $H_n-\ln n$ tend vers la constante d'Euler $\gamma\approx0{,}577$. Un équivalent ne dit pas que la différence tend vers $0$.
- [ ] $\sum_{k=1}^{+\infty}\frac1k=\int_1^{+\infty}\frac{dt}{t}$.
  > Faux : les deux divergent, aucun des deux membres n'existe comme nombre. Et même en cas de convergence, la série et l'intégrale n'ont pas la même valeur en général.
