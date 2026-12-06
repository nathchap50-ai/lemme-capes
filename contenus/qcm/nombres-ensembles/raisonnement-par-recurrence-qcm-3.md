---
id: raisonnement-par-recurrence-qcm-3
notions: [raisonnement-par-recurrence]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
La suite $(u_n)$ est définie par $u_0 = u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. Pour démontrer que $u_n \leq 2^n$ pour tout $n \in \mathbb{N}$, quelles méthodes conviennent ?

## Choix
- [x] Une récurrence double, initialisée en $n = 0$ et $n = 1$.
  > Hérédité : si $u_n \leq 2^n$ et $u_{n+1} \leq 2^{n+1}$, alors $u_{n+2} \leq 2^{n+1} + 2^n \leq 2^{n+2}$.
- [ ] Une récurrence double, initialisée en $n = 0$ seulement.
  > L'hérédité utilise deux termes : sans $P(1)$, on ne peut même pas obtenir $P(2)$.
- [x] Une récurrence simple sur $Q(n)$ : « $u_n \leq 2^n$ et $u_{n+1} \leq 2^{n+1}$ ».
  > C'est la même preuve qu'une récurrence double, reformulée : $Q(0)$ est vraie et $Q(n)$ implique $Q(n+1)$.
- [ ] Une récurrence simple sur « $u_n \leq 2^n$ », initialisée en $n = 0$.
  > L'hypothèse $u_n \leq 2^n$ seule ne majore pas $u_{n+1} = u_n + u_{n-1}$ : il manque une information sur $u_{n-1}$.
