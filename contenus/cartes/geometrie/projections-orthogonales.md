---
notions: [projections-orthogonales]
origine: lemme
relecture: a-relire
---

## Projection orthogonale sur $F$ de base orthonormée $(e_1,\dots,e_k)$ {#formule}
$p_F(x)=\sum_{i=1}^k\langle x,e_i\rangle e_i$.

## Projection orthogonale sur une droite $\mathbb{R}u$ {#droite}
$p(x)=\frac{\langle x,u\rangle}{\|u\|^2}u$ (pas besoin de normaliser $u$, à condition de diviser par $\|u\|^2$).

## Distance de $x$ à $F$ {#distance}
$d(x,F)=\|x-p_F(x)\|$ ; $p_F(x)$ est l'unique point de $F$ le plus proche de $x$, par le théorème de Pythagore.

## Reconnaître une projection orthogonale {#caracterisation}
Un projecteur $p$ est orthogonal si et seulement si $\ker p\perp\mathrm{Im}\,p$ ; en base orthonormée, si et seulement si sa matrice est symétrique.

## Inégalité de Bessel {#bessel}
$\|p_F(x)\|^2=\sum\langle x,e_i\rangle^2\leq\|x\|^2$.

## Projection et symétrie orthogonales {#symetrie}
$s_F=2p_F-\mathrm{id}_E$.
