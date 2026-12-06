---
id: comparaison-serie-integrale-qcm-3
notions: [comparaison-serie-integrale]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est un équivalent, quand $n\to+\infty$, du reste $R_n=\sum_{k=n+1}^{+\infty}\dfrac{1}{k^2}$ ?

## Choix
- [x] $\dfrac1n$
  > Juste : $t\mapsto\frac1{t^2}$ est positive et décroissante, donc $\int_{n+1}^{+\infty}\frac{dt}{t^2}\leq R_n\leq\int_n^{+\infty}\frac{dt}{t^2}$, soit $\frac1{n+1}\leq R_n\leq\frac1n$.
- [ ] $\dfrac1{(n+1)^2}$
  > Faux : c'est seulement le premier terme du reste ; $R_n$ est beaucoup plus grand ($R_n\geq\frac1{n+1}$).
- [ ] $\dfrac{1}{n^3}$
  > Faux : $R_n\geq\frac1{n+1}$ et $\frac{1/(n+1)}{1/n^3}=\frac{n^3}{n+1}\to+\infty$, donc $R_n$ n'est pas équivalent à $\frac1{n^3}$.
- [ ] $\dfrac{\pi^2}{6}-\dfrac1n$
  > Faux : cette quantité tend vers $\frac{\pi^2}{6}$, alors que $R_n\to0$.
