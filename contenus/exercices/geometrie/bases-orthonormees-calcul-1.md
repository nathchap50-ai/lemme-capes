---
id: bases-orthonormees-calcul-1
type: calcul
titre: "Coordonnées en base orthonormée, puis Gram-Schmidt sur les polynômes"
notions: [bases-orthonormees]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: [coordonnees-base-non-orthonormee]
reponse: '(2\sqrt{2}\,;\,\sqrt{2}\,;\,2)\text{ ; }\left(\frac{1}{\sqrt2},\sqrt{\frac32}X,\sqrt{\frac58}(3X^2-1)\right)'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Dans $\mathbb{R}^3$ usuel, on pose $e_1=\frac{1}{\sqrt2}(1,1,0)$, $e_2=\frac{1}{\sqrt2}(1,-1,0)$ et $e_3=(0,0,1)$. Vérifie que $(e_1,e_2,e_3)$ est une base orthonormée, puis donne les coordonnées de $x=(3,1,2)$ dans cette base.
2. On munit $\mathbb{R}_2[X]$ de $\langle P,Q\rangle=\int_{-1}^1P(t)Q(t)\,\mathrm{d}t$. Justifie que c'est un produit scalaire, puis applique le procédé de Gram-Schmidt à la base $(1,X,X^2)$.

## Indices
1. Vérifie normes et produits scalaires deux à deux.
2. En base orthonormée, la $i$-ème coordonnée de $x$ est $\langle x,e_i\rangle$.
3. Pour la question 2, $\int_{-1}^1t^k\,\mathrm{d}t$ est nul pour $k$ impair et vaut $\frac{2}{k+1}$ pour $k$ pair.

## Étape clé
$x=\langle x,e_1\rangle e_1+\langle x,e_2\rangle e_2+\langle x,e_3\rangle e_3$.

## Corrigé
**1.** $\|e_1\|^2=\frac{1+1}{2}=1$, $\|e_2\|^2=1$, $\|e_3\|^2=1$ ; $\langle e_1,e_2\rangle=\frac{1-1}{2}=0$, $\langle e_1,e_3\rangle=\langle e_2,e_3\rangle=0$. C'est une famille orthonormée de $3$ vecteurs (donc libre) en dimension $3$ : une base orthonormée.

$\langle x,e_1\rangle=\frac{3+1}{\sqrt2}=2\sqrt2$, $\langle x,e_2\rangle=\frac{3-1}{\sqrt2}=\sqrt2$, $\langle x,e_3\rangle=2$. Les coordonnées sont $(2\sqrt2,\sqrt2,2)$.

Vérification : $\|x\|^2=9+1+4=14=8+2+4$.

**2.** La forme est bilinéaire, symétrique et positive. Si $\int_{-1}^1P^2=0$, la fonction continue positive $P^2$ est nulle sur $[-1,1]$ : $P$ a une infinité de racines, donc $P=0$. C'est un produit scalaire.

Gram-Schmidt, avec $\int_{-1}^1t^k\,\mathrm{d}t=0$ pour $k$ impair et $\frac{2}{k+1}$ pour $k$ pair :
- $\|1\|^2=2$, donc $e_0=\frac{1}{\sqrt2}$ ;
- $\langle X,e_0\rangle=0$ : $v_1=X$, $\|X\|^2=\frac23$, donc $e_1=\sqrt{\frac32}\,X$ ;
- $\langle X^2,e_1\rangle=0$ et $\langle X^2,e_0\rangle e_0=\frac12\int_{-1}^1t^2\,\mathrm{d}t=\frac13$, donc $v_2=X^2-\frac13$, puis
$$
\|v_2\|^2=\int_{-1}^1\left(t^4-\frac23t^2+\frac19\right)\mathrm{d}t=\frac25-\frac49+\frac29=\frac{8}{45},\qquad e_2=\sqrt{\frac{45}{8}}\left(X^2-\frac13\right)=\sqrt{\frac58}\,(3X^2-1).
$$
On reconnaît, à un facteur près, les premiers polynômes de Legendre $1$, $X$, $\frac12(3X^2-1)$.

## Erreurs fréquentes
- Résoudre un système linéaire, ce qui est juste mais inutilement long en base orthonormée.
- Oublier le facteur $\frac{1}{\sqrt2}$ dans $\langle x,e_1\rangle$.
