---
notions: [complexes-argument]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'un argument de $z \in \mathbb{C}^*$ ? {#definition}
Une mesure de l'angle orienté $(\vec{u}, \overrightarrow{OM})$, où $M$ a pour affixe $z$. Il est défini modulo $2\pi$. Le nombre $0$ n'a pas d'argument.

## Quand $\rho(\cos\varphi + i\sin\varphi)$ est-elle une forme trigonométrique de $z$ ? {#forme-trigo}
Quand $\rho > 0$ : alors $\rho = |z|$ et $\varphi$ est un argument de $z$. Avec $\rho < 0$, ce n'est pas une forme trigonométrique.

## Arguments d'un produit, d'un quotient, d'un conjugué, d'une puissance {#proprietes}
Pour $z, z' \neq 0$ et $n \in \mathbb{Z}$, modulo $2\pi$ : $\arg(zz') \equiv \arg z + \arg z'$, $\arg\frac{z}{z'} \equiv \arg z - \arg z'$, $\arg \bar{z} \equiv -\arg z$, $\arg z^n \equiv n \arg z$.

## Un argument de $a + ib$ est-il $\arctan\frac{b}{a}$ ? {#arctan}
Seulement si $a > 0$. Pour $a < 0$, il faut ajouter $\pi$ : $\arg(-1 - i) \equiv -\frac{3\pi}{4}$, alors que $\arctan 1 = \frac{\pi}{4}$.

## Angle orienté et quotient d'affixes {#angle}
Pour $A$, $B$, $C$ deux à deux distincts : $(\overrightarrow{AB}, \overrightarrow{AC}) \equiv \arg\dfrac{z_C - z_A}{z_B - z_A} \pmod{2\pi}$.

## Caractériser les réels et les imaginaires purs non nuls par l'argument {#reels}
$z \in \mathbb{R}^*$ si et seulement si $\arg z \equiv 0 \pmod{\pi}$ ; $z \in i\mathbb{R}^*$ si et seulement si $\arg z \equiv \frac{\pi}{2} \pmod{\pi}$.
