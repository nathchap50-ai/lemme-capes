---
id: suites-extraites-qcm-1
notions: [suites-extraites]
geste: appliquer
difficulte: 1
duree: 2
confusions: [suite-alternee-sans-limite-finie, une-extraite-converge-donc-la-suite]
origine: lemme
relecture: a-relire
---

## Question
Pour $n \geq 1$, on pose $u_n = (-1)^n + \frac{1}{n}$ et $v_n = \frac{(-1)^n}{n}$. Quelles affirmations sont justes ?

## Choix
- [x] $(u_n)$ n'a pas de limite.
  > Juste : $u_{2p} = 1 + \frac{1}{2p} \to 1$ et $u_{2p+1} = -1 + \frac{1}{2p+1} \to -1$. Deux suites extraites de limites différentes interdisent toute limite.
- [ ] $(u_n)$ converge vers $1$, car $(u_{2n})$ converge vers $1$.
  > Faux : la convergence d'une seule suite extraite ne dit rien de la suite entière.
- [ ] $(v_n)$ n'a pas de limite, car elle change de signe à chaque rang.
  > Faux : $|v_n| = \frac{1}{n} \to 0$, donc $v_n \to 0$. Une suite alternée peut converger, vers $0$.
- [x] $(v_n)$ converge vers $0$.
  > Juste : $|v_n - 0| = \frac{1}{n}$ tend vers $0$.
