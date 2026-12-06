---
id: cauchy-schwarz
titre: "Inégalité de Cauchy-Schwarz"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-abstrait]]"]
ouvre_sur: []
voir_aussi: ["[[bases-orthonormees]]", "[[inegalites-integrales-valeur-moyenne]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $E$ un espace vectoriel réel muni d'un produit scalaire $\langle\cdot,\cdot\rangle$, de norme associée $\|x\|=\sqrt{\langle x,x\rangle}$ (voir [[produit-scalaire-abstrait]]). Pour tous $x,y\in E$ :

$$
|\langle x,y\rangle|\leq\|x\|\,\|y\|,
$$

avec **égalité si et seulement si $x$ et $y$ sont colinéaires**.

**Démonstration.** Si $x=0$, tout est clair. Sinon, la fonction $t\mapsto\|tx+y\|^2=t^2\|x\|^2+2t\langle x,y\rangle+\|y\|^2$ est un trinôme de degré $2$ positif sur $\mathbb{R}$, donc de discriminant négatif ou nul : $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2\leq 0$. L'égalité équivaut à l'existence d'une racine $t_0$, c'est-à-dire à $t_0x+y=0$, grâce au caractère défini du produit scalaire.

**Conséquence : inégalité triangulaire (Minkowski).** $\|x+y\|\leq\|x\|+\|y\|$, avec égalité si et seulement si l'un des vecteurs est un multiple **positif** de l'autre (ou l'un est nul). Elle fait de $\|\cdot\|$ une norme.

**Formes usuelles.**

- Dans $\mathbb{R}^n$ : $\left(\sum_{i=1}^{n}a_ib_i\right)^2\leq\left(\sum_{i=1}^{n}a_i^2\right)\left(\sum_{i=1}^{n}b_i^2\right)$.
- Pour $f,g$ continues sur $[a,b]$ ($a<b$) : $\left(\int_a^b fg\right)^2\leq\int_a^b f^2\int_a^b g^2$.

Elle permet aussi de définir l'angle non orienté de deux vecteurs non nuls par $\cos\theta=\frac{\langle x,y\rangle}{\|x\|\,\|y\|}\in[-1,1]$.

## Exemples et contre-exemples

- Pour $a_1,\dots,a_n$ réels, avec $b_i=1$ : $\left(\sum a_i\right)^2\leq n\sum a_i^2$, égalité si et seulement si tous les $a_i$ sont égaux.
- Pour $f$ continue et strictement positive sur $[0,1]$ : $\int_0^1 f\cdot\int_0^1\frac1f\geq 1$, en appliquant l'inégalité à $\sqrt f$ et $1/\sqrt f$.
- Égalité dans l'inégalité triangulaire : $x=(1,0)$, $y=(-1,0)$ sont colinéaires mais $\|x+y\|=0<2$ ; la colinéarité ne suffit pas, il faut le même sens.

## Erreurs classiques

- Dans la preuve, oublier le cas $x=0$ (le trinôme n'est alors plus de degré $2$).
- Énoncer le cas d'égalité « $x=y$ » ou « $x$ et $y$ de même sens » au lieu de « colinéaires ».
- Appliquer l'inégalité avec une forme bilinéaire symétrique qui n'est pas positive (sans positivité, la preuve par le discriminant tombe).

## À l'oral

Leçon 19 (produit scalaire dans le plan) pour le cas du plan ; à l'oral bac+3, la démonstration et le cas d'égalité sont des attendus.
