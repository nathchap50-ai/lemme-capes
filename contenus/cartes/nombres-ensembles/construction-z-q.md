---
notions: [construction-z-q]
origine: lemme
relecture: a-relire
---

## Construction de $\mathbb{Z}$ : quelle relation sur $\mathbb{N} \times \mathbb{N}$ ? {#relation-z}
$(a, b) \sim (c, d) \iff a + d = b + c$ ; le couple $(a, b)$ représente « $a - b$ ». $\mathbb{Z} = (\mathbb{N} \times \mathbb{N})/\sim$.

## Construction de $\mathbb{Q}$ : quelle relation, sur quel ensemble ? {#relation-q}
Sur $\mathbb{Z} \times \mathbb{Z}^*$ : $(p, q) \sim (p', q') \iff pq' = p'q$ ; $(p, q)$ représente « $p/q$ ».

## Que faut-il vérifier pour définir une opération sur des classes ? {#bien-defini}
Que le résultat ne dépend pas des représentants choisis : si $x \sim x'$ et $y \sim y'$, alors le résultat pour $(x, y)$ est équivalent au résultat pour $(x', y')$.

## Où sert $q' \neq 0$ dans la transitivité de la relation définissant $\mathbb{Q}$ ? {#transitivite}
De $pq' = p'q$ et $p'q'' = p''q'$, on tire $pq'q'' = p''qq'$, puis on simplifie par $q' \neq 0$ (intégrité de $\mathbb{Z}$) : $pq'' = p''q$.

## Pourquoi exclure $q = 0$ dans la construction de $\mathbb{Q}$ ? {#exclure-zero}
Sur $\mathbb{Z} \times \mathbb{Z}$, la relation n'est plus transitive : $(1, 1) \sim (0, 0) \sim (2, 1)$ mais $(1, 1) \not\sim (2, 1)$.

## Écriture irréductible d'un rationnel {#irreductible}
Tout rationnel s'écrit de façon unique $\frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$, $p \wedge q = 1$. Sans $q > 0$, pas d'unicité : $\frac{1}{2} = \frac{-1}{-2}$.
