---
id: formule-taylor-young-qcm-2
notions: [formule-taylor-young]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [taylor-young-global]
origine: lemme
relecture: a-relire
---

## Question
On note $T_2(x) = 1 + x + \frac{x^2}{2}$. Que permet d'affirmer la **seule** formule de Taylor-Young appliquée à $\exp$ en $0$ à l'ordre $2$ ?

## Choix
- [x] $\displaystyle\lim_{x \to 0} \frac{e^x - T_2(x)}{x^2} = 0$.
  > Juste : c'est la définition de $e^x - T_2(x) = o(x^2)$ quand $x \to 0$.
- [ ] Il existe $C > 0$ tel que $|e^x - T_2(x)| \leq C x^2$ pour tout réel $x$.
  > Faux, et même faux tout court : $\frac{e^x - T_2(x)}{x^2} \to +\infty$ quand $x \to +\infty$. Taylor-Young est un énoncé au voisinage de $0$.
- [ ] $|e^1 - T_2(1)| \leq 1$.
  > L'inégalité est vraie ($e - 2{,}5 \approx 0{,}22$) mais Taylor-Young ne la donne pas : le $o(x^2)$ ne fournit aucune majoration en $x = 1$. Il faut le reste intégral ou Taylor-Lagrange.
- [x] $e^x - 1 - x \sim \dfrac{x^2}{2}$ quand $x \to 0$.
  > Juste : $e^x - 1 - x = \frac{x^2}{2} + o(x^2)$, et un DL dont le premier terme non nul est $\frac{x^2}{2}$ donne cet équivalent.
