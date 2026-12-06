---
id: algorithmes-suites-qcm-2
notions: [algorithmes-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 5
confusions: [somme-terme-decale]
origine: lemme
relecture: a-relire
---

## Question
On note $u_0 = 2$, $u_{k+1} = 0{,}5\,u_k + 3$ et $S_n = u_0 + u_1 + \dots + u_n$. Lesquels de ces programmes donnent à `s` la valeur $S_n$ ?

```python
# Programme A
u = 2
s = 0
for k in range(n + 1):
    s = s + u
    u = 0.5 * u + 3

# Programme B
u = 2
s = 0
for k in range(n):
    u = 0.5 * u + 3
    s = s + u

# Programme C
u = 2
s = u
for k in range(n):
    u = 0.5 * u + 3
    s = s + u

# Programme D
u = 2
s = 0
for k in range(n + 1):
    u = 0.5 * u + 3
    s = s + u
```

## Choix
- [x] Le programme A.
  > On ajoute $u_k$ avant de calculer $u_{k+1}$, pour $k = 0, \dots, n$.
- [ ] Le programme B.
  > Il ajoute $u_1, \dots, u_n$ : il oublie $u_0$.
- [x] Le programme C.
  > `s = u` compte $u_0$, puis la boucle ajoute $u_1, \dots, u_n$.
- [ ] Le programme D.
  > Il ajoute $u_1, \dots, u_{n+1}$ : tout est décalé d'un rang.
