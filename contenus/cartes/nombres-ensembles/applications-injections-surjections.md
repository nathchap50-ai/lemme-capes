---
notions: [applications-injections-surjections]
origine: lemme
relecture: a-relire
---

## Écrire avec des quantificateurs « $f : E \to F$ est injective » {#injective}
$\forall (x, x') \in E^2,\ f(x) = f(x') \Rightarrow x = x'$. Forme contraposée équivalente : $x \neq x' \Rightarrow f(x) \neq f(x')$.

## Écrire avec des quantificateurs « $f : E \to F$ est surjective » {#surjective}
$\forall y \in F,\ \exists x \in E,\ y = f(x)$ : tout élément de $F$ a au moins un antécédent.

## Nier « $f$ est injective » et « $f$ est surjective » {#negations}
Non injective : $\exists (x, x') \in E^2,\ x \neq x'$ et $f(x) = f(x')$. Non surjective : $\exists y \in F,\ \forall x \in E,\ f(x) \neq y$.

## $g \circ f$ injective : que peut-on dire de $f$ et de $g$ ? Et si $g \circ f$ est surjective ? {#composee}
$g \circ f$ injective $\Rightarrow$ $f$ injective (rien sur $g$). $g \circ f$ surjective $\Rightarrow$ $g$ surjective (rien sur $f$).

## Quand « injective » équivaut-il à « surjective » ? {#fini}
Si $E$ et $F$ sont finis **de même cardinal**. C'est faux pour des ensembles infinis : $n \mapsto n + 1$ est injective de $\mathbb{N}$ dans $\mathbb{N}$ sans être surjective.

## Caractériser une bijection par une application $g$ {#caracterisation}
$f : E \to F$ est bijective si et seulement s'il existe $g : F \to E$ telle que $g \circ f = \mathrm{id}_E$ et $f \circ g = \mathrm{id}_F$ ; alors $g = f^{-1}$, unique.
