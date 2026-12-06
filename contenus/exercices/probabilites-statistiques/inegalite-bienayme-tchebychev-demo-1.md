---
id: inegalite-bienayme-tchebychev-demo-1
type: demonstration
titre: "De Markov à Bienaymé-Tchebychev"
notions: [inegalite-bienayme-tchebychev]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [markov-sans-positivite]
origine: lemme
relecture: a-relire
---

## Énoncé
On se place sur un espace probabilisé fini.

1. Soit $X$ une variable aléatoire positive et $a>0$. Démontre l'inégalité de Markov : $P(X\geq a)\leq\frac{E(X)}{a}$.
2. Soit $Y$ une variable aléatoire et $\delta>0$. Déduis-en l'inégalité de Bienaymé-Tchebychev : $P(|Y-E(Y)|\geq\delta)\leq\frac{V(Y)}{\delta^2}$.

## Indices
1. Compare $X$ et $a\,\mathbf{1}_{(X\geq a)}$ en chaque issue, en distinguant $X(\omega)\geq a$ et $X(\omega)<a$.
2. Utilise la croissance de l'espérance et $E(\mathbf{1}_A)=P(A)$.
3. Applique la question 1 à $X=(Y-E(Y))^2$ et $a=\delta^2$.

## Étape clé
L'inégalité ponctuelle $X\geq a\,\mathbf{1}_{(X\geq a)}$, qui utilise la positivité de $X$ sur l'événement $(X<a)$.

## Corrigé
**1.** Soit $\omega\in\Omega$. Si $X(\omega)\geq a$, alors $a\,\mathbf{1}_{(X\geq a)}(\omega)=a\leq X(\omega)$. Sinon, $a\,\mathbf{1}_{(X\geq a)}(\omega)=0\leq X(\omega)$ car $X\geq 0$. Donc $a\,\mathbf{1}_{(X\geq a)}\leq X$, et par croissance de l'espérance,
$$
aP(X\geq a)=E\big(a\,\mathbf{1}_{(X\geq a)}\big)\leq E(X).
$$
Comme $a>0$, on divise par $a$.

**2.** La variable $X=(Y-E(Y))^2$ est positive, d'espérance $V(Y)$. Comme $\delta>0$ et que la fonction carré est strictement croissante sur $\mathbb{R}_+$, $(|Y-E(Y)|\geq\delta)=(X\geq\delta^2)$. L'inégalité de Markov avec $a=\delta^2>0$ donne
$$
P(|Y-E(Y)|\geq\delta)=P(X\geq\delta^2)\leq\frac{E(X)}{\delta^2}=\frac{V(Y)}{\delta^2}.
$$

## Erreurs fréquentes
- Omettre le cas $X(\omega)<a$, le seul où sert la positivité.
- Appliquer Markov à $Y-E(Y)$, qui n'est pas positive.
