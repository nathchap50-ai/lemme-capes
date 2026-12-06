---
id: image-directe-reciproque-demo-1
type: demonstration
titre: "Image d'une intersection et injectivité"
notions: [image-directe-reciproque]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [egalite-une-seule-inclusion]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : E \to F$ une application.

1. Montre que pour toutes parties $A, A'$ de $E$, $f(A \cap A') \subset f(A) \cap f(A')$.
2. Montre que si $f$ est injective, il y a égalité pour toutes parties $A, A'$.
3. Montre la réciproque : si l'égalité a lieu pour toutes parties $A, A'$, alors $f$ est injective.

## Indices
1. Pour 2, prends $y \in f(A) \cap f(A')$ : il a un antécédent $a \in A$ et un antécédent $a' \in A'$.
2. L'injectivité force $a = a'$.
3. Pour 3, applique l'hypothèse à des singletons $A = \{x\}$, $A' = \{x'\}$.

## Étape clé
Dans la question 2, voir que les deux antécédents de $y$ sont a priori différents, et que c'est l'injectivité qui les identifie.

## Corrigé
**1.** Soit $y \in f(A \cap A')$ : $y = f(x)$ avec $x \in A \cap A'$. Comme $x \in A$, $y \in f(A)$ ; comme $x \in A'$, $y \in f(A')$.

**2.** Supposons $f$ injective et soit $y \in f(A) \cap f(A')$. Il existe $a \in A$ et $a' \in A'$ tels que $f(a) = y = f(a')$. Par injectivité, $a = a'$, donc $a \in A \cap A'$ et $y \in f(A \cap A')$. Avec 1, on a l'égalité.

**3.** Supposons l'égalité pour toutes parties, et soient $x, x' \in E$ tels que $f(x) = f(x')$. Avec $A = \{x\}$ et $A' = \{x'\}$ : $f(A) \cap f(A') = \{f(x)\} \neq \varnothing$, donc $f(A \cap A') \neq \varnothing$, ce qui impose $A \cap A' \neq \varnothing$, c'est-à-dire $x = x'$. Donc $f$ est injective.

## Erreurs fréquentes
- Dans la question 2, prendre « un $x$ tel que $f(x) = y$ » et affirmer qu'il est à la fois dans $A$ et dans $A'$.
- Oublier la question 1, c'est-à-dire l'une des deux inclusions.
