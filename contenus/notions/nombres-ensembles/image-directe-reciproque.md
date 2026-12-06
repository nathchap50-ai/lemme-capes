---
id: image-directe-reciproque
titre: "Image directe et image réciproque"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[applications-injections-surjections]]"]
ouvre_sur: []
voir_aussi: ["[[ensembles-operations]]", "[[continuite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f : E \to F$ une application, $A \subset E$ et $B \subset F$.

- **Image directe** de $A$ : $f(A) = \{f(x) \mid x \in A\} = \{y \in F \mid \exists x \in A,\ y = f(x)\}$.
- **Image réciproque** de $B$ : $f^{-1}(B) = \{x \in E \mid f(x) \in B\}$.

L'image réciproque est définie pour **toute** application, bijective ou non. La notation $f^{-1}(B)$ ne suppose pas l'existence d'une réciproque.

## Énoncé

Pour $A, A' \subset E$ et $B, B' \subset F$ :

1. $f^{-1}(B \cup B') = f^{-1}(B) \cup f^{-1}(B')$, $f^{-1}(B \cap B') = f^{-1}(B) \cap f^{-1}(B')$ et $f^{-1}(F \setminus B) = E \setminus f^{-1}(B)$.
2. $f(A \cup A') = f(A) \cup f(A')$, mais seulement $f(A \cap A') \subset f(A) \cap f(A')$, avec égalité pour tous $A, A'$ si et seulement si $f$ est injective.
3. $A \subset f^{-1}(f(A))$, avec égalité pour tout $A$ si $f$ est injective.
4. $f(f^{-1}(B)) = B \cap f(E) \subset B$, avec égalité pour tout $B$ si $f$ est surjective.

## Exemples et contre-exemples

Avec $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2$ :

- $f([-1,2]) = [0,4]$ et non $[1,4]$ : il faut étudier la fonction sur toute la partie, pas seulement aux bornes.
- $f^{-1}([1,4]) = [-2,-1] \cup [1,2]$ et $f^{-1}(\{-1\}) = \varnothing$.
- $A = \{-1\}$, $A' = \{1\}$ : $f(A \cap A') = \varnothing$ alors que $f(A) \cap f(A') = \{1\}$.
- $f^{-1}(f([0,1])) = [-1,1] \neq [0,1]$.

## Erreurs classiques

- Calculer $f(I)$ en prenant les images des bornes de $I$ sans tenir compte des variations de $f$.
- Croire que $f^{-1}(B)$ n'a de sens que si $f$ est bijective.
- Affirmer $f(A \cap A') = f(A) \cap f(A')$ sans hypothèse d'injectivité.
- Confondre une fonction et son ensemble image $f(E)$ (confusion relevée par le jury 2026, bac+5).

## À l'oral

Bac+3 : utile dès que l'exercice porte sur des applications entre ensembles ou sur la [[continuite]] (l'image d'un intervalle par une fonction continue est un intervalle). Bac+5 : leçon 31 (théorème des valeurs intermédiaires).
