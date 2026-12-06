---
id: operations-limites-suites-qcm-1
notions: [operations-limites-suites]
geste: rappeler
difficulte: 1
duree: 2
confusions: [forme-indeterminee-tranchee]
origine: lemme
relecture: a-relire
---

## Question
Dans quelles situations les limites de $(u_n)$ et $(v_n)$ **ne suffisent pas** à déterminer la limite demandée ?

## Choix
- [x] $u_n \to +\infty$, $v_n \to -\infty$ ; limite de $u_n + v_n$.
  > Forme $+\infty - \infty$ : $(n+1) - n \to 1$ mais $n^2 - n \to +\infty$.
- [x] $u_n \to 0$, $v_n \to +\infty$ ; limite de $u_n v_n$.
  > Forme $0 \times \infty$ : $\frac1n \times n = 1$, $\frac1n \times n^2 = n \to +\infty$.
- [ ] $u_n \to +\infty$, $v_n \to +\infty$ ; limite de $u_n v_n$.
  > Ce n'est pas une forme indéterminée : le produit tend vers $+\infty$.
- [ ] $u_n \to 2$, $v_n \to 0$ avec $v_n > 0$ pour tout $n$ ; limite de $\frac{u_n}{v_n}$.
  > Pas indéterminé : le quotient tend vers $+\infty$, car le numérateur tend vers un réel strictement positif et le dénominateur vers $0$ par valeurs positives.
- [x] $u_n \to 0$, $v_n \to 0$ avec $v_n \neq 0$ ; limite de $\frac{u_n}{v_n}$.
  > Forme $\frac00$ : $\frac{1/n}{1/n^2} = n$, $\frac{1/n^2}{1/n} = \frac1n$.
