---
id: cardinal-ensemble-fini-demo-1
type: demonstration
titre: "Principe des tiroirs et entiers consécutifs"
notions: [cardinal-ensemble-fini]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\geq 1$.

1. Énonce le principe des tiroirs pour une application $f:E\to F$ entre ensembles finis.
2. Montre que, si l'on choisit $n+1$ entiers distincts dans $\llbracket 1,2n\rrbracket$, deux d'entre eux sont consécutifs.
3. Montre que ce résultat devient faux si l'on choisit seulement $n$ entiers.

## Indices
1. Principe des tiroirs : si $\operatorname{card}(E)>\operatorname{card}(F)$, aucune application de $E$ dans $F$ n'est injective.
2. Découpe $\llbracket 1,2n\rrbracket$ en $n$ « tiroirs » de deux entiers consécutifs.
3. Pour la question 3, pense aux nombres impairs.

## Étape clé
Choisir les bons tiroirs : $\{1,2\},\{3,4\},\dots,\{2n-1,2n\}$, et définir l'application qui envoie un entier sur le numéro de son tiroir.

## Corrigé
**1.** Si $E$ et $F$ sont finis et $\operatorname{card}(E)>\operatorname{card}(F)$, alors aucune application $f:E\to F$ n'est injective : il existe $x\neq y$ dans $E$ tels que $f(x)=f(y)$. (Une injection $f$ réalise une bijection de $E$ sur $f(E)\subset F$, d'où $\operatorname{card}(E)=\operatorname{card}f(E)\leq\operatorname{card}(F)$.)

**2.** Soit $E\subset\llbracket 1,2n\rrbracket$ avec $\operatorname{card}(E)=n+1$. Pour $k\in\llbracket 1,n\rrbracket$, on note $T_k=\{2k-1,2k\}$ : ces $n$ parties forment une partition de $\llbracket 1,2n\rrbracket$. On définit $f:E\to\llbracket 1,n\rrbracket$ par $f(x)=\left\lceil\frac x2\right\rceil$, qui est l'indice $k$ tel que $x\in T_k$. Comme $\operatorname{card}(E)=n+1>n$, $f$ n'est pas injective : il existe $x\neq y$ dans $E$ avec $f(x)=f(y)=k$. Alors $\{x,y\}\subset T_k=\{2k-1,2k\}$ et $x\neq y$, donc $\{x,y\}=\{2k-1,2k\}$ : ce sont deux entiers consécutifs.

**3.** Les $n$ entiers impairs $1,3,\dots,2n-1$ appartiennent à $\llbracket 1,2n\rrbracket$, et deux impairs distincts diffèrent d'au moins $2$ : aucun couple n'est formé d'entiers consécutifs. La borne $n+1$ est donc optimale.

## Erreurs fréquentes
- Choisir des tiroirs qui se chevauchent, comme $\{1,2\},\{2,3\},\dots$ : ils ne forment pas une partition et l'argument tombe.
- Se contenter d'un exemple pour la question 2 : il faut traiter un choix quelconque de $n+1$ entiers.
