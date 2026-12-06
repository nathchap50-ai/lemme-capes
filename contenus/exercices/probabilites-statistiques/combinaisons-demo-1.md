---
id: combinaisons-demo-1
type: demonstration
titre: "Formule du capitaine et somme pondérée"
notions: [combinaisons]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\geq 1$.

1. Montre que pour tout $k\in\llbracket 1,n\rrbracket$, $k\binom{n}{k}=n\binom{n-1}{k-1}$, d'abord par le calcul, puis par un dénombrement.
2. En déduis la valeur de $\displaystyle\sum_{k=0}^{n}k\binom{n}{k}$.

## Indices
1. Par le calcul : écris $\binom nk$ avec des factorielles et simplifie $\frac{k}{k!}$.
2. Par dénombrement : compte de deux façons les couples (équipe de $k$ joueurs parmi $n$, capitaine de cette équipe).
3. Pour la question 2, le terme $k=0$ est nul ; réindexe avec $j=k-1$.

## Étape clé
Dans le double dénombrement, bien définir l'ensemble compté : les couples $(A,c)$ où $A\subset\llbracket 1,n\rrbracket$, $\operatorname{card}(A)=k$ et $c\in A$.

## Corrigé
**1. Par le calcul.** Pour $1\leq k\leq n$,
$$
k\binom nk=\frac{k\cdot n!}{k!\,(n-k)!}=\frac{n!}{(k-1)!\,(n-k)!}=n\cdot\frac{(n-1)!}{(k-1)!\,\big((n-1)-(k-1)\big)!}=n\binom{n-1}{k-1}.
$$

**Par dénombrement.** Soit $\mathcal{C}$ l'ensemble des couples $(A,c)$ avec $A$ partie à $k$ éléments de $\llbracket 1,n\rrbracket$ et $c\in A$.
- On choisit d'abord $A$ ($\binom nk$ choix) puis $c$ dans $A$ ($k$ choix) : $\operatorname{card}\mathcal{C}=k\binom nk$.
- On choisit d'abord $c$ ($n$ choix) puis $A\setminus\{c\}$, partie à $k-1$ éléments de $\llbracket 1,n\rrbracket\setminus\{c\}$ ($\binom{n-1}{k-1}$ choix) : $\operatorname{card}\mathcal{C}=n\binom{n-1}{k-1}$.

Dans chaque cas, le nombre de choix à la seconde étape ne dépend pas du choix fait à la première, et deux suites de choix distinctes donnent deux couples distincts. D'où l'égalité.

**2.** Le terme $k=0$ est nul, donc
$$
\sum_{k=0}^{n}k\binom nk=\sum_{k=1}^{n}n\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}.
$$
Interprétation probabiliste : si $X\sim\mathcal{B}\left(n,\frac12\right)$, alors $E(X)=\sum_k k\binom nk 2^{-n}=\frac n2$.

## Erreurs fréquentes
- Oublier de traiter le terme $k=0$ avant d'appliquer la formule, qui n'est valable que pour $k\geq 1$.
- Dans le dénombrement, ne pas dire que l'on compte le **même** ensemble des deux façons.
