---
id: relations-comparaison-qcm-1
notions: [relations-comparaison]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [composer-un-equivalent, equivalent-difference-nulle]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ et $(v_n)$ deux suites de réels strictement positifs, avec $u_n \sim v_n$ et $v_n \to +\infty$. Quelles affirmations sont toujours vraies ?

## Choix
- [ ] $e^{u_n} \sim e^{v_n}$.
  > Faux : avec $u_n = n + 1$ et $v_n = n$, le quotient $\frac{e^{u_n}}{e^{v_n}}$ vaut $e$. Il faudrait $u_n - v_n \to 0$.
- [x] $u_n^2 \sim v_n^2$.
  > Juste : le produit d'équivalents est licite, et $\frac{u_n^2}{v_n^2} = \left(\frac{u_n}{v_n}\right)^2 \to 1$.
- [ ] $u_n - v_n \to 0$.
  > Faux : $u_n = n^2 + n$ et $v_n = n^2$ sont équivalentes, et la différence $n$ tend vers $+\infty$.
- [x] $\ln u_n \sim \ln v_n$.
  > Juste : $\ln u_n = \ln v_n + \ln \frac{u_n}{v_n}$, le second terme tend vers $0$ et $\ln v_n \to +\infty$, donc $\frac{\ln u_n}{\ln v_n} = 1 + \frac{\ln(u_n/v_n)}{\ln v_n} \to 1$.
