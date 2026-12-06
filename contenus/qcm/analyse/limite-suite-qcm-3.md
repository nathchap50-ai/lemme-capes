---
id: limite-suite-qcm-3
notions: [limite-suite]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $n \in \mathbb{N}^*$, on pose $u_n = (-1)^n + \dfrac1n$. Quelles affirmations sont vraies ?

## Choix
- [ ] $(u_n)$ converge vers $0$, car $\frac1n \to 0$.
  > $(-1)^n$ ne tend pas vers $0$ : $u_{2k} = 1 + \frac{1}{2k} \geq 1$ pour tout $k$.
- [x] $(u_n)$ est bornée.
  > $|u_n| \leq 1 + \frac1n \leq 2$.
- [x] $(u_n)$ n'a pas de limite.
  > Si $u_n \to \ell$ (réel), alors $(-1)^n = u_n - \frac1n \to \ell$, impossible puisque $|(-1)^{n+1} - (-1)^n| = 2$. Elle est bornée, donc ne tend pas vers $\pm\infty$.
- [ ] $(u_n)$ tend vers $1$, car ses termes s'approchent de $1$ pour $n$ pair.
  > Il faut que **tous** les termes soient proches de $1$ à partir d'un certain rang ; les termes d'indice impair sont proches de $-1$.
