---
id: developpements-limites-qcm-1
notions: [developpements-limites]
geste: appliquer
difficulte: 2
duree: 3
confusions: [dl-compose-sans-limite-nulle]
origine: lemme
relecture: a-relire
---

## Question
Quel est le développement limité d'ordre $2$ en $0$ de $x \mapsto e^{\cos x}$ ?

## Choix
- [ ] $1 + \cos x + \dfrac{\cos^2 x}{2} + o(x^2)$.
  > Faux : on a substitué $\cos x$ dans le DL de $\exp$ en $0$, alors que $\cos x \to 1$ et non $0$. Ce n'est d'ailleurs pas un polynôme en $x$.
- [ ] $e - \dfrac{x^2}{2} + o(x^2)$.
  > Faux : le terme en $x^2$ doit lui aussi être multiplié par $e$. On a $e^{\cos x} = e \cdot e^{\cos x - 1}$.
- [x] $e - \dfrac{e}{2}x^2 + o(x^2)$.
  > Juste : $u = \cos x - 1 = -\frac{x^2}{2} + o(x^2)$ tend vers $0$, $e^u = 1 + u + o(u)$ et $o(u) = o(x^2)$.
- [ ] $1 - \dfrac{x^2}{2} + o(x^2)$.
  > Faux : c'est le DL de $\cos x$. En $0$, $e^{\cos x}$ vaut $e$, pas $1$.
