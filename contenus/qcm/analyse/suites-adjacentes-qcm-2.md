---
id: suites-adjacentes-qcm-2
notions: [suites-adjacentes]
geste: rappeler
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $(u_n)$ croissante et $(v_n)$ décroissante, adjacentes, de limite commune $\ell$. Quelles affirmations sont vraies pour tout $n$ ?

## Choix
- [x] $u_n \leq \ell \leq v_n$
  > La limite d'une suite croissante majore ses termes, celle d'une suite décroissante les minore.
- [ ] $u_n < \ell < v_n$
  > Il faut la monotonie stricte : les suites constantes $u_n = v_n = 0$ sont adjacentes et $u_n = \ell = v_n$.
- [x] $|\ell - u_n| \leq v_n - u_n$
  > Conséquence de $u_n \leq \ell \leq v_n$ : $0 \leq \ell - u_n \leq v_n - u_n$.
- [ ] $\ell = \dfrac{u_0 + v_0}{2}$
  > Aucune raison : $u_n = 0$ et $v_n = \frac{1}{n+1}$ sont adjacentes, de limite $\ell = 0$, alors que $\frac{u_0 + v_0}{2} = \frac12$.
