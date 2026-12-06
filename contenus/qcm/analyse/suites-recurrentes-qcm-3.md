---
id: suites-recurrentes-qcm-3
notions: [suites-recurrentes]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On étudie $u_0 = 0$, $u_{n+1} = \cos u_n$, et $\alpha$ l'unique solution de $\cos x = x$ dans $[0, 1]$. Quelle majoration de $|u_n - \alpha|$ l'inégalité des accroissements finis fournit-elle ?

## Choix
- [x] $|u_n - \alpha| \leq (\sin 1)^n$
  > Juste : $[0, 1]$ est stable par $\cos$, $|\cos'(x)| = |\sin x| \leq \sin 1$ sur $[0, 1]$, et $|u_0 - \alpha| = \alpha \leq 1$.
- [ ] $|u_n - \alpha| \leq \frac{1}{2^n}$
  > Faux : rien ne donne la constante $\frac{1}{2}$ ; sur $[0, 1]$, la meilleure borne de $|\sin|$ est $\sin 1 \approx 0{,}84$.
- [ ] $|u_n - \alpha| \leq 1^n = 1$, donc pas de convergence prouvée.
  > Faux : majorer $|\sin|$ par $1$ est trop grossier ; il faut se restreindre à $[0, 1]$, intervalle stable, où $|\sin| \leq \sin 1 < 1$.
- [ ] $|u_n - \alpha| \leq (\cos 1)^n$
  > Faux : c'est $f' = -\sin$ qu'il faut majorer, pas $f = \cos$.
