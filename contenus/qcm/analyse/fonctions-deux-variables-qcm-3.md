---
id: fonctions-deux-variables-qcm-3
notions: [fonctions-deux-variables]
geste: appliquer
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [majoration-polaire-dependant-de-theta]
origine: lemme
relecture: a-relire
---

## Question
On veut montrer que $f(x,y) = \dfrac{x^3}{x^2+y^2}$ tend vers $0$ en $(0,0)$. Quelles justifications sont correctes ?

## Choix
- [x] $|f(x,y)| \leq |x| \leq \sqrt{x^2+y^2}$, car $x^2 \leq x^2+y^2$.
  > Juste : la majoration ne dépend que de $\|(x,y)\|$ et tend vers $0$.
- [x] En polaires, $|f(r\cos\theta, r\sin\theta)| = r|\cos\theta|^3 \leq r$ pour tous $r>0$ et $\theta$.
  > Juste : la majoration $g(r) = r$ est indépendante de $\theta$ et tend vers $0$.
- [ ] Pour chaque $\theta$ fixé, $f(r\cos\theta, r\sin\theta) \to 0$ quand $r \to 0$.
  > Insuffisant : c'est vrai, mais une limite à $\theta$ fixé ne prouve pas la limite de $f$ (voir $\frac{x^2y}{x^4+y^2}$, pour laquelle c'est aussi vrai sans que $f$ ait de limite).
- [ ] $f(x,0) = x \to 0$ et $f(0,y) = 0$, donc $f \to 0$.
  > Faux : les axes ne suffisent pas ; $\frac{xy}{x^2+y^2}$ est nulle sur les axes et n'a pas de limite.
