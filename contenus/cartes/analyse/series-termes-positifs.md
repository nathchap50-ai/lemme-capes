---
notions: [series-termes-positifs]
origine: lemme
relecture: a-relire
---

## Série à termes positifs : caractérisation de la convergence par les sommes partielles ? {#sommes-partielles}
$(S_n)$ est croissante ; $\sum u_n$ converge si et seulement si $(S_n)$ est majorée. Sinon $S_n\to+\infty$.

## Énonce le théorème de comparaison par majoration. {#majoration}
Si $0\leq u_n\leq v_n$ à partir d'un certain rang : $\sum v_n$ converge $\Rightarrow$ $\sum u_n$ converge ; $\sum u_n$ diverge $\Rightarrow$ $\sum v_n$ diverge.

## Pourquoi la positivité est-elle indispensable dans la comparaison ? {#signe-comparaison}
$-\frac1n\leq\frac1{n^2}$ et $\sum\frac1{n^2}$ converge, mais $\sum\left(-\frac1n\right)$ diverge.

## Énonce la comparaison par équivalents. {#equivalents}
Si $v_n>0$ à partir d'un certain rang et $u_n\sim v_n$, alors $\sum u_n$ et $\sum v_n$ ont même nature.

## Contre-exemple à la comparaison par équivalents sans signe constant ? {#equivalents-signe}
$v_n=\frac{(-1)^n}{\sqrt n}$ et $u_n=v_n+\frac1n$ : $u_n\sim v_n$, $\sum v_n$ converge (série alternée ; ou regrouper les termes deux à deux), $\sum u_n$ diverge.

## Nature de $\sum\sin\frac1n$ ? {#sin-1-sur-n}
Divergente : $\sin\frac1n>0$ et $\sin\frac1n\sim\frac1n$, terme d'une série de Riemann divergente.

## Nature de $\sum n^2e^{-n}$ ? {#domination}
Convergente : $n^2e^{-n}=o\left(\frac1{n^2}\right)$ car $n^4e^{-n}\to0$ ; terme positif, comparaison à $\sum\frac1{n^2}$.

## Les équivalents permettent-ils de calculer la somme ? {#nature-pas-somme}
Non, seulement la nature : $\frac1{n(n+1)}\sim\frac1{n^2}$, mais les sommes valent $1$ et $\frac{\pi^2}6$.
