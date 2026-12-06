---
id: convergence-simple-uniforme-qcm-2
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [convergence-simple-donc-uniforme]
origine: lemme
relecture: a-relire
---

## Question
Une suite de fonctions $(f_n)_{n \geq 1}$ définies sur $]0, +\infty[$ vérifie : pour tout $n \geq 1$ et tout $x > 0$, $|f_n(x)| \leq \dfrac{1}{nx}$. Que peux-tu en conclure, **sans autre information** ?

## Choix
- [x] $(f_n)$ converge simplement vers $0$ sur $]0, +\infty[$.
  > Juste : à $x > 0$ fixé, $\frac{1}{nx} \to 0$, et on conclut par encadrement.
- [x] $(f_n)$ converge uniformément vers $0$ sur $[1, +\infty[$.
  > Juste : pour $x \geq 1$, $|f_n(x)| \leq \frac1n$, majorant indépendant de $x$ qui tend vers $0$.
- [ ] $(f_n)$ converge uniformément vers $0$ sur $]0, +\infty[$.
  > Faux en général : le majorant $\frac{1}{nx}$ dépend de $x$ et n'est pas borné quand $x \to 0^+$. Par exemple $f_n(x) = \frac{1}{1 + nx}$ vérifie l'hypothèse, mais $f_n\!\left(\frac1n\right) = \frac12$ pour tout $n$.
- [ ] $(f_n)$ ne converge pas uniformément vers $0$ sur $]0, +\infty[$.
  > Faux en général : l'hypothèse ne l'interdit pas. La fonction nulle, ou $f_n(x) = \frac{1}{n(1+x)}$ (convergence uniforme, majorée par $\frac1n$), vérifie aussi $|f_n(x)| \leq \frac{1}{nx}$, puisque $\frac{1}{n(1+x)} \leq \frac{1}{nx}$.
