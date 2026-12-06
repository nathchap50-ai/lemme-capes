---
id: suites-arithmetico-geometriques-qcm-1
notions: [suites-arithmetico-geometriques]
geste: appliquer
difficulte: 1
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On pose $u_0 = 4$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = 0{,}5\,u_n + 3$. Pour tout $n$, $u_n$ vaut :

## Choix
- [x] $6 - 2 \times 0{,}5^n$
  > Point fixe $\ell = \frac{3}{1 - 0{,}5} = 6$, puis $u_n = 0{,}5^n(u_0 - 6) + 6$. Contrôle : $u_1 = 5$ et $6 - 2 \times 0{,}5 = 5$.
- [ ] $6 + 4 \times 0{,}5^n$
  > La suite géométrique est $(u_n - 6)$, de premier terme $u_0 - 6 = -2$, et non $u_0 = 4$. Pour $n = 0$ on trouverait $10 \neq 4$.
- [ ] $6 - 2 \times 0{,}5^{n+1}$
  > Exposant décalé : pour $n = 0$ on trouverait $5 \neq u_0$.
- [ ] $4 \times 0{,}5^n + 3n$
  > On ne peut pas traiter séparément la partie géométrique et la partie arithmétique : $u_1$ vaudrait $5$, mais $u_2$ vaudrait $7 \neq 5{,}5$.
