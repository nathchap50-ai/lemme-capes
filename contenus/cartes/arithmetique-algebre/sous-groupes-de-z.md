---
notions: [sous-groupes-de-z]
origine: lemme
relecture: a-relire
---

## Décris tous les sous-groupes de $(\mathbb{Z}, +)$ {#enonce}
Ce sont les $n\mathbb{Z}$ avec $n \in \mathbb{N}$, et $n$ est unique.

## Quel élément choisir dans un sous-groupe $H \neq \{0\}$ de $\mathbb{Z}$ ? {#plus-petit-positif}
Le plus petit élément de $H \cap \mathbb{N}^*$ (non vide car $H$ contient un $a \neq 0$ et $-a$). La division euclidienne montre alors que $H = n\mathbb{Z}$.

## Quand a-t-on $a\mathbb{Z} \subset b\mathbb{Z}$ ? {#inclusion}
Si et seulement si $b \mid a$. Par exemple $12\mathbb{Z} \subset 4\mathbb{Z}$.

## Que valent $a\mathbb{Z} + b\mathbb{Z}$ et $a\mathbb{Z} \cap b\mathbb{Z}$ ? {#somme-intersection}
$a\mathbb{Z} + b\mathbb{Z} = \operatorname{pgcd}(a, b)\,\mathbb{Z}$ (Bézout) et $a\mathbb{Z} \cap b\mathbb{Z} = \operatorname{ppcm}(a, b)\,\mathbb{Z}$.

## Comment éviter un cercle vicieux entre Bézout et les sous-groupes de $\mathbb{Z}$ ? {#cercle}
Démontrer la description des sous-groupes par la seule division euclidienne, puis en déduire Bézout.

## Les sous-groupes de $(\mathbb{R}, +)$ sont-ils tous de la forme $a\mathbb{Z}$ ? {#reels}
Non : $\mathbb{Q}$, ou $\mathbb{Z} + \sqrt 2\,\mathbb{Z}$, qui est dense dans $\mathbb{R}$.
