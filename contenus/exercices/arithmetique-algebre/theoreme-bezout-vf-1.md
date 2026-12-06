---
id: theoreme-bezout-vf-1
type: vrai-faux
titre: "Une relation égale à 2"
notions: [theoreme-bezout]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [bezout-reciproque-d]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b \in \mathbb{Z}$. Vrai ou faux : s'il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 2$, alors $\operatorname{pgcd}(a, b) = 2$.

## Indices
1. Que peut-on vraiment déduire de $au + bv = 2$ sur le PGCD ?
2. Essaie $a = b = 1$.

## Étape clé
Une relation $au + bv = d$ montre seulement que $\operatorname{pgcd}(a, b)$ divise $d$.

## Corrigé
**Faux.** Avec $a = b = 1$, $u = v = 1$ : $1 + 1 = 2$, mais $\operatorname{pgcd}(1, 1) = 1$.

Ce que l'on peut dire : $\operatorname{pgcd}(a, b)$ divise $au + bv = 2$, donc $\operatorname{pgcd}(a, b) \in \{1, 2\}$. Le théorème de Bézout n'a de réciproque que pour la valeur $1$ : si $au + bv = 1$, le PGCD divise $1$, donc vaut $1$.
