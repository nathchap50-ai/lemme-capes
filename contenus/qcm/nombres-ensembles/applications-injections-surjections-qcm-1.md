---
id: applications-injections-surjections-qcm-1
notions: [applications-injections-surjections]
geste: rappeler
difficulte: 1
duree: 2
confusions: [injectivite-a-l-envers]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : E \to F$ une application. Quelles assertions signifient que $f$ est injective ?

## Choix
- [x] $\forall (x, x') \in E^2,\ f(x) = f(x') \Rightarrow x = x'$.
  > C'est la définition : deux éléments de même image sont égaux.
- [ ] $\forall (x, x') \in E^2,\ x = x' \Rightarrow f(x) = f(x')$.
  > Cette implication est vraie pour toute application : elle dit seulement que $f(x)$ est bien défini.
- [x] $\forall (x, x') \in E^2,\ x \neq x' \Rightarrow f(x) \neq f(x')$.
  > C'est la contraposée de la définition, donc une formulation équivalente.
- [ ] $\forall y \in F,\ \exists !\, x \in E,\ y = f(x)$.
  > Cela signifie que $f$ est bijective : tout élément de $F$ a exactement un antécédent. L'injectivité demande « au plus un ».
