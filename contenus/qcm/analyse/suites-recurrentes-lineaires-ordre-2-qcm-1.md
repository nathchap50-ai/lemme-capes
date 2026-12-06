---
id: suites-recurrentes-lineaires-ordre-2-qcm-1
notions: [suites-recurrentes-lineaires-ordre-2]
geste: appliquer
difficulte: 1
duree: 2
confusions: [racine-double-sans-facteur-n]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la forme générale des suites réelles vérifiant $u_{n+2} = 6u_{n+1} - 9u_n$ pour tout $n$ ?

## Choix
- [ ] $u_n = \lambda\, 3^n$, $\lambda \in \mathbb{R}$
  > Faux : la racine $3$ est double, il manque le terme $\mu n 3^n$. Cette forme ne donne qu'une droite de solutions, alors que l'espace est de dimension $2$.
- [x] $u_n = (\lambda + \mu n)\, 3^n$, $\lambda, \mu \in \mathbb{R}$
  > Juste : $r^2 - 6r + 9 = (r-3)^2$, racine double $3$.
- [ ] $u_n = \lambda\, 3^n + \mu\, (-3)^n$, $\lambda, \mu \in \mathbb{R}$
  > Faux : $-3$ n'est pas racine de $r^2 - 6r + 9$ ; $(-3)^2 - 6 \cdot (-3) + 9 = 36 \neq 0$.
- [ ] $u_n = \lambda\, 3^n + \mu\, 9^n$, $\lambda, \mu \in \mathbb{R}$
  > Faux : on a pris les coefficients de la relation pour des racines. $9$ n'est pas racine : $81 - 54 + 9 = 36$.
