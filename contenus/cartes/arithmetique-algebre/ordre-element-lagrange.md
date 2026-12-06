---
notions: [ordre-element-lagrange]
origine: lemme
relecture: a-relire
---

## Définis l'ordre d'un élément $x$ d'un groupe {#definition}
Le plus petit $k \in \mathbb{N}^*$ tel que $x^k = e$, s'il en existe ; sinon $x$ est d'ordre infini.

## Si $x$ est d'ordre $d$, quand a-t-on $x^k = e$ ? {#caracterisation}
Si et seulement si $d \mid k$. Ainsi $x^k = x^\ell \iff k \equiv \ell \pmod d$.

## De $x^k = e$, que peut-on conclure sur l'ordre de $x$ ? {#divise}
Seulement que l'ordre divise $k$, pas qu'il vaut $k$.

## Énonce le théorème de Lagrange {#lagrange}
Si $G$ est fini et $H$ est un sous-groupe de $G$, $|H|$ divise $|G|$ : les classes $xH$ partitionnent $G$ et ont toutes $|H|$ éléments.

## Corollaire pour les éléments {#corollaire}
Dans un groupe fini $G$, l'ordre de tout élément divise $|G|$, donc $x^{|G|} = e$.

## La réciproque de Lagrange est-elle vraie ? {#reciproque}
Non : $A_4$ (12 éléments) n'a pas de sous-groupe d'ordre $6$, et $S_3$ n'a pas d'élément d'ordre $6$.
