---
notions: [divisibilite-division-euclidienne]
origine: lemme
relecture: a-relire
---

## Définis « $b$ divise $a$ » pour $a, b \in \mathbb{Z}$ {#definition}
$b \mid a$ s'il existe $k \in \mathbb{Z}$ tel que $a = kb$. C'est une relation (vraie ou fausse), pas un nombre.

## Énonce le théorème de la division euclidienne dans $\mathbb{Z}$ {#division}
Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, il existe un unique couple $(q, r) \in \mathbb{Z}^2$ tel que $a = bq + r$ et $0 \leq r < b$.

## Quotient et reste de la division euclidienne de $-17$ par $5$ {#negatif}
$-17 = 5 \times (-4) + 3$ : $q = -4$ et $r = 3$. Le reste est toujours positif ou nul.

## Si $c \mid a$ et $c \mid b$, que divise $c$ ? {#combinaison}
Toute combinaison $ua + vb$ avec $u, v \in \mathbb{Z}$ : $a = ck$, $b = c\ell$ donnent $ua + vb = c(uk + v\ell)$.

## Sur quoi repose l'existence de la division euclidienne ? {#existence}
Sur le bon ordre de $\mathbb{N}$ : $\{a - bk,\ k \in \mathbb{Z}\} \cap \mathbb{N}$ est non vide, son plus petit élément est le reste. On peut aussi prendre $q = \lfloor a/b \rfloor$.

## Que divise $0$, et par quoi $0$ est-il divisible ? {#zero}
$0$ est divisible par tout entier ($0 = 0 \times b$) ; $0$ ne divise que $0$.
