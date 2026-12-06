---
notions: [decomposition-facteurs-premiers]
origine: lemme
relecture: a-relire
---

## Énonce le théorème fondamental de l'arithmétique {#enonce}
Tout entier $n \geq 2$ s'écrit $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ avec $p_1 < \cdots < p_k$ premiers et $\alpha_i \in \mathbb{N}^*$, et cette écriture est unique.

## Sur quoi reposent l'existence et l'unicité ? {#preuve}
Existence : récurrence forte, avec l'existence d'un diviseur premier. Unicité : lemme d'Euclide, donc Gauss ou Bézout.

## Combien $n = \prod p_i^{\alpha_i}$ a-t-il de diviseurs positifs ? {#nombre-diviseurs}
$\prod (\alpha_i + 1)$ : l'exposant de $p_i$ dans un diviseur va de $0$ à $\alpha_i$. Ainsi $360 = 2^3 \times 3^2 \times 5$ en a $24$.

## PGCD et PPCM avec les valuations {#valuations}
$v_p(\operatorname{pgcd}(a, b)) = \min(v_p(a), v_p(b))$ et $v_p(\operatorname{ppcm}(a, b)) = \max(v_p(a), v_p(b))$.

## Caractérise $a \mid b$ par les valuations ($a, b \in \mathbb{N}^*$) {#divisibilite}
$a \mid b$ si et seulement si $v_p(a) \leq v_p(b)$ pour tout nombre premier $p$.

## Quand $n \in \mathbb{N}^*$ est-il un carré parfait ? {#carre}
Quand tous ses exposants $v_p(n)$ sont pairs ; c'est aussi quand son nombre de diviseurs est impair.
