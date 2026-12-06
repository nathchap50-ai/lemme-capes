---
id: groupes-cycliques-demo-1
type: demonstration
titre: "Groupe de cardinal premier"
notions: [groupes-cycliques, ordre-element-lagrange]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $p$ un nombre premier et $G$ un groupe de cardinal $p$. Montre que $G$ est cyclique et que tout élément autre que le neutre l'engendre. En déduire que deux groupes de cardinal $p$ sont isomorphes.

## Indices
1. Soit $x \neq e$. Quel est le cardinal possible de $\langle x \rangle$ ?
2. Utilise le théorème de Lagrange.

## Étape clé
$|\langle x \rangle|$ divise $p$ et vaut au moins $2$ : il vaut $p$.

## Corrigé
Comme $p \geq 2$, $G$ contient un élément $x \neq e$. Le sous-groupe $\langle x \rangle$ contient $e$ et $x$, donc a au moins $2$ éléments ; par Lagrange, son cardinal divise $p$. Les diviseurs positifs de $p$ étant $1$ et $p$, $|\langle x \rangle| = p = |G|$, donc $\langle x \rangle = G$.

Ainsi $G$ est cyclique de cardinal $p$, donc isomorphe à $(\mathbb{Z}/p\mathbb{Z}, +)$ ; deux groupes de cardinal $p$ sont isomorphes à ce même groupe, donc entre eux.
