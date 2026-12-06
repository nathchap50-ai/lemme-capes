---
notions: [cardinal-ensemble-fini]
origine: lemme
relecture: a-relire
---

## Énonce la formule du cardinal d'une réunion de deux ensembles finis {#reunion}
$\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)$. Les cardinaux ne s'additionnent que si $A\cap B=\varnothing$.

## Combien d'éléments compte $\llbracket a,b\rrbracket$, pour des entiers $a\leq b$ ? {#intervalle-entiers}
$b-a+1$. Par exemple $\llbracket 3,7\rrbracket=\{3,4,5,6,7\}$ a $5$ éléments.

## Cardinal d'un produit cartésien {#produit}
Si $E$ et $F$ sont finis, $\operatorname{card}(E\times F)=\operatorname{card}(E)\times\operatorname{card}(F)$ ; plus généralement $\operatorname{card}(E^p)=\operatorname{card}(E)^p$.

## Si $\operatorname{card}(E)=\operatorname{card}(F)$ et $f:E\to F$, que peut-on dire ? {#injective-surjective}
Pour $E$ et $F$ **finis** : $f$ injective $\iff$ $f$ surjective $\iff$ $f$ bijective. C'est faux pour des ensembles infinis : $n\mapsto n+1$ est injective de $\mathbb{N}$ dans $\mathbb{N}$ sans être surjective.

## Énonce le principe des bergers {#bergers}
Si $f:E\to F$ est surjective et que chaque élément de $F$ a exactement $p$ antécédents, alors $\operatorname{card}(E)=p\,\operatorname{card}(F)$. C'est l'argument qui donne $\binom{n}{k}=\frac{A_n^k}{k!}$.

## Formule du crible pour trois ensembles finis {#crible-trois}
$\operatorname{card}(A\cup B\cup C)=\operatorname{card}A+\operatorname{card}B+\operatorname{card}C-\operatorname{card}(A\cap B)-\operatorname{card}(A\cap C)-\operatorname{card}(B\cap C)+\operatorname{card}(A\cap B\cap C)$.
