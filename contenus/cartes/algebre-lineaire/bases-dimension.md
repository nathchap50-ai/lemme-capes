---
notions: [bases-dimension]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'une base de $E$ ? {#definition}
Une famille libre et génératrice de $E$. De façon équivalente : tout vecteur de $E$ s'écrit de manière **unique** comme combinaison linéaire de ses vecteurs.

## Le lemme qui fonde la notion de dimension {#lemme}
Dans un espace engendré par $n$ vecteurs, toute famille de $n+1$ vecteurs est liée. Il en découle que toutes les bases ont le même cardinal.

## Si $\dim E=n$, que dire d'une famille de exactement $n$ vecteurs ? {#cardinal-n}
Elle est libre $\iff$ elle est génératrice $\iff$ c'est une base. Il suffit donc de vérifier une seule des deux propriétés.

## Dimensions à connaître {#dimensions-usuelles}
$\dim\mathbb{K}^n=n$, $\dim\mathcal{M}_{n,p}(\mathbb{K})=np$, $\dim\mathcal{P}_n=n+1$ (fonctions polynomiales de degré au plus $n$ ; plus tard $\dim\mathbb{K}_n[X]=n+1$), $\dim_{\mathbb{R}}\mathbb{C}=2$, $\dim_{\mathbb{C}}\mathbb{C}=1$ ; l'espace de toutes les fonctions polynomiales est de dimension infinie.

## $F\subset E$, $E$ de dimension finie et $\dim F=\dim E$ : que conclure ? {#egalite}
$F=E$. L'inclusion est indispensable : deux droites distinctes de $\mathbb{R}^2$ ont la même dimension.

## Dimension de $\{P\in\mathcal{P}_n,\ P(a)=0\}$ ($n\geq 1$) {#evaluation}
$n$ : on écrit $P=\sum_{j=0}^{n}c_j(x-a)^j$ ; alors $P(a)=c_0$, et le sous-espace a pour base les fonctions $x\mapsto(x-a)^j$, $1\leq j\leq n$. (Plus loin : c'est le noyau d'une forme linéaire non nulle, un hyperplan.)
