---
id: applications-injections-surjections-qcm-2
notions: [applications-injections-surjections]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $f : E \to F$ et $g : F \to G$ deux applications telles que $g \circ f$ soit injective. Que peut-on affirmer à coup sûr ?

## Choix
- [x] $f$ est injective.
  > Si $f(x) = f(x')$, alors $g(f(x)) = g(f(x'))$, donc $x = x'$ par injectivité de $g \circ f$.
- [ ] $g$ est injective.
  > Faux : avec $E = \{0\}$, $F = \{0, 1\}$, $G = \{0\}$, $f(0) = 0$ et $g$ constante, $g \circ f$ est injective (son ensemble de départ n'a qu'un élément) mais $g(0) = g(1)$.
- [ ] $f$ est surjective.
  > Faux : dans l'exemple précédent, $1$ n'a pas d'antécédent par $f$.
- [ ] $g \circ f$ est bijective.
  > Faux : rien n'assure la surjectivité. Avec $f = g = $ l'application $n \mapsto n + 1$ de $\mathbb{N}$ dans $\mathbb{N}$, $g \circ f : n \mapsto n + 2$ est injective et ne prend pas la valeur $0$.
