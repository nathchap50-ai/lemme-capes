---
id: image-directe-reciproque-qcm-2
notions: [image-directe-reciproque]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [image-reciproque-suppose-bijection]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : E \to F$ une application quelconque, $A, A' \subset E$ et $B \subset F$. Quelles égalités sont toujours vraies ?

## Choix
- [x] $f^{-1}(F \setminus B) = E \setminus f^{-1}(B)$.
  > $x \in f^{-1}(F \setminus B) \iff f(x) \notin B \iff x \notin f^{-1}(B)$.
- [ ] $f(A \cap A') = f(A) \cap f(A')$.
  > Seule l'inclusion $\subset$ est vraie en général. Pour $x \mapsto x^2$, $A = \{-1\}$, $A' = \{1\}$ : $\varnothing \neq \{1\}$.
- [ ] $f^{-1}(f(A)) = A$.
  > Seulement $A \subset f^{-1}(f(A))$ : pour $x \mapsto x^2$, $f^{-1}(f([0, 1])) = [-1, 1]$.
- [x] $f(A \cup A') = f(A) \cup f(A')$.
  > $y$ a un antécédent dans $A \cup A'$ si et seulement s'il en a un dans $A$ ou dans $A'$.
