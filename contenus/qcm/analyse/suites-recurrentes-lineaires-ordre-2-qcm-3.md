---
id: suites-recurrentes-lineaires-ordre-2-qcm-3
notions: [suites-recurrentes-lineaires-ordre-2]
geste: rappeler
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $a, b$ réels avec $b \neq 0$, et $E$ l'ensemble des suites réelles telles que $u_{n+2} = au_{n+1} + bu_n$. Quelles affirmations sont justes ?

## Choix
- [x] $E$ est un espace vectoriel de dimension $2$.
  > Juste : $u \mapsto (u_0, u_1)$ est linéaire et bijective de $E$ sur $\mathbb{R}^2$.
- [ ] $E$ est de dimension infinie, puisqu'il contient des suites.
  > Faux : l'espace de **toutes** les suites est de dimension infinie, mais $E$ est déterminé par deux valeurs initiales.
- [x] Si $r \neq 0$, la suite $(r^n)$ est dans $E$ si et seulement si $r^2 = ar + b$.
  > Juste : on divise $r^{n+2} = ar^{n+1} + br^n$ par $r^n \neq 0$.
- [ ] Deux suites non nulles de $E$ en forment toujours une base.
  > Faux : il faut qu'elles soient non colinéaires. $(r^n)$ et $(2r^n)$ sont deux solutions non nulles liées.
