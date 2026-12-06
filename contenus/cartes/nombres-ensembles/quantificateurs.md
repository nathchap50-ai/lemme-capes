---
notions: [quantificateurs]
origine: lemme
relecture: a-relire
---

## Nier « $\forall x \in E,\ P(x)$ » et « $\exists x \in E,\ P(x)$ » {#negations}
$\exists x \in E,\ \text{non}\,P(x)$ et $\forall x \in E,\ \text{non}\,P(x)$.

## $\exists y,\ \forall x,\ P(x, y)$ et $\forall x,\ \exists y,\ P(x, y)$ {#ordre}
Le premier implique le second ; la réciproque est fausse : $\forall x \in \mathbb{R},\ \exists y,\ y > x$ est vraie, $\exists y,\ \forall x,\ y > x$ est fausse.

## Nier « $(u_n)$ est majorée » {#majoree}
$\forall M \in \mathbb{R},\ \exists n \in \mathbb{N},\ u_n > M$. La négation de $u_n \leq M$ est $u_n > M$.

## Nier « $(u_n)$ converge vers $\ell$ » {#limite}
$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \geq N,\ |u_n - \ell| > \varepsilon$.

## Variable muette, variable libre {#muette}
Dans $\forall x \in E,\ P(x)$, $x$ est muette : on peut la renommer. Une variable non quantifiée doit avoir été fixée avant.

## Quel est l'ordre des quantificateurs dans la continuité et la continuité uniforme ? {#continuite}
Continuité sur $I$ : $\forall x,\ \forall \varepsilon,\ \exists \delta$ ($\delta$ dépend de $x$). Uniforme : $\forall \varepsilon,\ \exists \delta,\ \forall x$ ($\delta$ ne dépend pas de $x$).
