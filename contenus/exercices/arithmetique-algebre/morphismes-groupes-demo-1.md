---
id: morphismes-groupes-demo-1
type: demonstration
titre: "Noyau et injectivité"
notions: [morphismes-groupes]
geste: rediger-preuve
difficulte: 1
duree: 15
profils: []
confusions: [noyau-sans-morphisme]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : G \to G'$ un morphisme de groupes, de neutres $e$ et $e'$.
1. Montre que $f(e) = e'$ et que $\operatorname{Ker} f$ est un sous-groupe de $G$.
2. Montre que $f$ est injectif si et seulement si $\operatorname{Ker} f = \{e\}$.

## Indices
1. $f(e) = f(ee) = f(e)f(e)$ : multiplie par $f(e)^{-1}$.
2. Calcule $f(xy^{-1})$ en fonction de $f(x)$ et $f(y)$.

## Étape clé
$f(x) = f(y) \iff f(xy^{-1}) = e' \iff xy^{-1} \in \operatorname{Ker} f$.

## Corrigé
1. $f(e) = f(ee) = f(e)f(e)$ ; en multipliant à gauche par $f(e)^{-1}$, $e' = f(e)$. Ensuite $f(x)f(x^{-1}) = f(xx^{-1}) = f(e) = e'$, donc $f(x^{-1}) = f(x)^{-1}$.
   $\operatorname{Ker} f$ contient $e$. Si $x, y \in \operatorname{Ker} f$, $f(xy^{-1}) = f(x)f(y)^{-1} = e'e'^{-1} = e'$, donc $xy^{-1} \in \operatorname{Ker} f$. C'est un sous-groupe.

2. Pour $x, y \in G$ : $f(xy^{-1}) = f(x)f(y)^{-1}$, donc $f(x) = f(y) \iff xy^{-1} \in \operatorname{Ker} f$.
   - Si $f$ est injectif et $x \in \operatorname{Ker} f$, alors $f(x) = e' = f(e)$, donc $x = e$.
   - Si $\operatorname{Ker} f = \{e\}$ et $f(x) = f(y)$, alors $xy^{-1} = e$, soit $x = y$.

## Erreurs fréquentes
- Utiliser ce critère pour une application qui n'est pas un morphisme.
