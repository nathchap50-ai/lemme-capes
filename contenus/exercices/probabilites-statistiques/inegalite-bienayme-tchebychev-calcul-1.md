---
id: inegalite-bienayme-tchebychev-calcul-1
type: calcul
titre: "Bienaymé-Tchebychev, puis une majoration unilatérale"
notions: [inegalite-bienayme-tchebychev]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [borne-prise-pour-valeur]
reponse: '\frac{3}{4}\text{ ; }P(X\geq 60)\leq\frac15'
origine: lemme
relecture: a-relire
---

## Énoncé
Le nombre $X$ de clients d'un magasin un jour donné a pour espérance $50$ et pour variance $25$. Sans autre information sur la loi de $X$ :
1. Donne un minorant de $P(40<X<60)$.
2. La question 1 donne aussi $P(X\geq 60)\leq\frac14$. Démontre que, pour tout réel $t\geq 0$, $P(X\geq 60)\leq\dfrac{25+t^2}{(10+t)^2}$, puis choisis $t$ pour obtenir $P(X\geq 60)\leq\frac15$.

## Indices
1. $(40<X<60)=(|X-50|<10)$.
2. Applique l'inégalité de Bienaymé-Tchebychev à l'événement contraire $(|X-50|\geq 10)$.
3. Pour la question 2, écris $(X\geq 60)=(X-50+t\geq 10+t)$ et applique l'inégalité de Markov à $(X-50+t)^2$.

## Étape clé
Réécrire l'encadrement comme un écart à l'espérance, puis passer au contraire.

## Corrigé
**1.** On a $(40<X<60)=(|X-E(X)|<10)$, événement contraire de $(|X-E(X)|\geq 10)$. Par l'inégalité de Bienaymé-Tchebychev,
$$
P(|X-50|\geq 10)\leq\frac{V(X)}{10^2}=\frac{25}{100}=\frac14,
$$
donc
$$
P(40<X<60)\geq 1-\frac14=\frac34.
$$
C'est un minorant valable pour toute loi d'espérance $50$ et de variance $25$ ; pour une loi précise, la probabilité est souvent bien plus grande.

**2.** Soit $t\geq 0$. Comme $10+t>0$,
$$
(X\geq 60)=(X-50+t\geq 10+t)\subset\big((X-50+t)^2\geq(10+t)^2\big).
$$
La variable $(X-50+t)^2$ est positive, d'espérance $E\big((X-50)^2\big)+2t\,E(X-50)+t^2=25+t^2$. L'inégalité de Markov donne donc
$$
P(X\geq 60)\leq\frac{25+t^2}{(10+t)^2}.
$$
La fonction $f:t\mapsto\frac{25+t^2}{(10+t)^2}$ a pour dérivée $\frac{2t(10+t)-2(25+t^2)}{(10+t)^3}=\frac{20t-50}{(10+t)^3}$ : elle est minimale en $t=\frac52$, où $f\left(\frac52\right)=\frac{31{,}25}{156{,}25}=\frac15$. Ainsi $P(X\geq 60)\leq\frac15$, mieux que $\frac14$.

En général, la même méthode donne $P\big(X-E(X)\geq\delta\big)\leq\frac{V(X)}{V(X)+\delta^2}$ (inégalité de Cantelli) : pour un écart d'un seul côté, on peut faire mieux que Bienaymé-Tchebychev.

## Erreurs fréquentes
- Affirmer $P(40<X<60)=\frac34$ : on n'obtient qu'une inégalité.
- Diviser par $10$ au lieu de $10^2$.
