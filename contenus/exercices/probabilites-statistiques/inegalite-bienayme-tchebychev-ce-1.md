---
id: inegalite-bienayme-tchebychev-ce-1
type: contre-exemple
titre: "Un cas d'égalité dans Bienaymé-Tchebychev"
notions: [inegalite-bienayme-tchebychev]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On dit souvent que l'inégalité de Bienaymé-Tchebychev est « grossière ». Montre qu'elle ne peut pas être améliorée en général : trouve une variable aléatoire $X$ et un réel $\delta>0$ tels que $P(|X-E(X)|\geq\delta)=\frac{V(X)}{\delta^2}$ avec $0<\frac{V(X)}{\delta^2}<1$.

## Indices
1. Cherche une variable qui ne prend que trois valeurs : $E(X)$ et $E(X)\pm\delta$.
2. Essaie $X$ à valeurs dans $\{-1,0,1\}$ avec $P(X=-1)=P(X=1)=q$.

## Étape clé
Dans la preuve, la seule perte vient de l'inégalité $(X-E(X))^2\geq\delta^2\mathbf{1}_{(|X-E(X)|\geq\delta)}$ ; elle est une égalité si $X-E(X)$ ne prend que les valeurs $0$ et $\pm\delta$.

## Corrigé
Soit $q\in\,]0,\frac12[$ et $X$ telle que $P(X=-1)=P(X=1)=q$ et $P(X=0)=1-2q$. Alors $E(X)=0$ et $V(X)=E(X^2)=2q$. Pour $\delta=1$ :
$$
P(|X|\geq 1)=P(X=-1)+P(X=1)=2q=\frac{V(X)}{1^2}.
$$
Avec par exemple $q=\frac14$, on a $P(|X|\geq 1)=\frac12=\frac{V(X)}{\delta^2}\in\,]0,1[$. L'inégalité est donc optimale : aucune constante plus petite que $1$ devant $\frac{V(X)}{\delta^2}$ ne conviendrait pour toutes les lois.

## Erreurs fréquentes
- Proposer $X$ uniforme sur $\{-1,1\}$ et $\delta=1$ : il y a bien égalité, mais la borne vaut $1$, cas sans intérêt.
