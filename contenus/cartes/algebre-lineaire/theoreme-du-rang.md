---
notions: [theoreme-du-rang]
origine: lemme
relecture: a-relire
---

## Énonce le théorème du rang {#enonce}
Si $E$ est de dimension finie et $f\in\mathcal{L}(E,F)$, alors $\operatorname{Im} f$ est de dimension finie et $\dim E=\dim\operatorname{Ker} f+\operatorname{rg} f$.

## Quelle hypothèse de dimension le théorème exige-t-il ? {#hypothese}
Que l'espace de **départ** $E$ soit de dimension finie ; $F$ peut être quelconque.

## Corollaire pour $\dim E=\dim F$ finie {#corollaire}
$f$ injective $\iff$ $f$ surjective $\iff$ $f$ bijective. C'est le cas de tout endomorphisme d'un espace de dimension finie.

## Le corollaire est-il vrai en dimension infinie ? {#dimension-infinie}
Non : sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$, $f\mapsto f'$ est surjective non injective, et $f\mapsto\big(x\mapsto\int_0^x f\big)$ est injective non surjective (son image ne contient que des fonctions nulles en $0$).

## Le théorème du rang donne-t-il $E=\operatorname{Ker} f\oplus\operatorname{Im} f$ ? {#pas-supplementaires}
Non : pour $f(x,y)=(y,0)$, $\operatorname{Ker} f=\operatorname{Im} f$. Il ne donne que l'égalité des dimensions.

## Rang d'une composée {#composee}
$\operatorname{rg}(g\circ f)\leq\min(\operatorname{rg} f,\operatorname{rg} g)$ ; composer par un isomorphisme ne change pas le rang.
