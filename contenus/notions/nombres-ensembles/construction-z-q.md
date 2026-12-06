---
id: construction-z-q
titre: "Construction de Z et de Q"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[entiers-naturels]]", "[[relations-equivalence]]"]
ouvre_sur: ["[[corps-des-reels]]", "[[nombres-irrationnels]]"]
voir_aussi: ["[[anneaux-corps]]", "[[fractions-et-rationnels]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Construction de $\mathbb{Z}$.** Sur $\mathbb{N} \times \mathbb{N}$, on pose $(a,b) \sim (c,d) \iff a + d = b + c$. C'est une relation d'équivalence (voir [[relations-equivalence]]) ; l'idée est que $(a,b)$ représente « $a - b$ ». On définit $\mathbb{Z} = (\mathbb{N} \times \mathbb{N})/\sim$, avec
$\overline{(a,b)} + \overline{(c,d)} = \overline{(a+c,\ b+d)}$ et $\overline{(a,b)} \times \overline{(c,d)} = \overline{(ac+bd,\ ad+bc)}$.

**Construction de $\mathbb{Q}$.** Sur $\mathbb{Z} \times \mathbb{Z}^*$, on pose $(p,q) \sim (p',q') \iff pq' = p'q$ ; $(p,q)$ représente « $p/q$ ». On définit $\mathbb{Q} = (\mathbb{Z} \times \mathbb{Z}^*)/\sim$, avec
$\frac{p}{q} + \frac{p'}{q'} = \frac{pq' + p'q}{qq'}$ et $\frac{p}{q} \times \frac{p'}{q'} = \frac{pp'}{qq'}$.

## Énoncé

1. Les opérations ci-dessus ne dépendent pas des représentants choisis.
2. $(\mathbb{Z}, +, \times)$ est un anneau commutatif intègre ; $n \mapsto \overline{(n,0)}$ est une injection de $\mathbb{N}$ dans $\mathbb{Z}$ compatible avec les opérations, ce qui permet d'identifier $\mathbb{N}$ à une partie de $\mathbb{Z}$.
3. $(\mathbb{Q}, +, \times)$ est un corps commutatif, le plus petit corps contenant $\mathbb{Z}$ (corps des fractions de $\mathbb{Z}$, voir [[anneaux-corps]]). Il est totalement ordonné par $\frac{p}{q} \geq 0 \iff pq \geq 0$.
4. Tout rationnel s'écrit de façon unique $\frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p \wedge q = 1$ (forme irréductible).

## Exemples et contre-exemples

- $(5,2)$ et $(3,0)$ sont équivalents ($5 + 0 = 2 + 3$) : ils représentent l'entier $3$.
- Il faut exclure $q = 0$ : avec $\mathbb{Z} \times \mathbb{Z}$, la relation « $pq' = p'q$ » n'est pas transitive ($(1,1) \sim (0,0) \sim (2,1)$, mais $(1,1) \not\sim (2,1)$).

## Erreurs classiques

- Oublier de vérifier que les opérations sont bien définies sur les classes (indépendance du représentant).
- Croire que la relation « $pq' = p'q$ » est transitive sans utiliser $q' \neq 0$ : on a $pq'q'' = p'qq'' = p''qq'$, puis on simplifie par $q' \neq 0$ grâce à l'intégrité de $\mathbb{Z}$.
- Affirmer l'unicité de l'écriture irréductible sans imposer $q > 0$ ($\frac{1}{2} = \frac{-1}{-2}$).

## À l'oral

Bac+3 et bac+5 : la construction de $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ est au programme des écrits ; à l'oral elle peut servir de recul sur les fractions du collège (voir [[fractions-et-rationnels]]). Bac+5 : leçon 43 (approche historique) pour l'évolution de la notion de nombre.
