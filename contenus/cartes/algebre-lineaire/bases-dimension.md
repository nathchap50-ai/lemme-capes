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
$\dim\mathbb{K}^n=n$, $\dim\mathbb{K}_n[X]=n+1$, $\dim\mathcal{M}_{n,p}(\mathbb{K})=np$, $\dim_{\mathbb{R}}\mathbb{C}=2$, $\dim_{\mathbb{C}}\mathbb{C}=1$ ; $\mathbb{K}[X]$ est de dimension infinie.

## $F\subset E$, $E$ de dimension finie et $\dim F=\dim E$ : que conclure ? {#egalite}
$F=E$. L'inclusion est indispensable : deux droites distinctes de $\mathbb{R}^2$ ont la même dimension.

## Dimension de $\{P\in\mathbb{K}_n[X],\ P(a)=0\}$ ($n\geq 1$) {#evaluation}
$n$ : c'est le noyau de la forme linéaire non nulle $P\mapsto P(a)$ ; une base est $\big(X-a,(X-a)^2,\dots,(X-a)^n\big)$.
