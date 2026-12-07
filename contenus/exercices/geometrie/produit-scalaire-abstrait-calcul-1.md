---
id: produit-scalaire-abstrait-calcul-1
type: calcul
titre: "Un angle entre deux fonctions, puis une matrice de Gram"
notions: [produit-scalaire-abstrait]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{\sqrt{3}}{2}\text{ ; }\det S=\frac{1}{2160}'
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $C([0,1],\mathbb{R})$ du produit scalaire $\langle f,g\rangle=\int_0^1f(t)g(t)\,\mathrm{d}t$. Soient $f:t\mapsto 1$ et $g:t\mapsto t$.

1. Calcule $\cos\theta=\frac{\langle f,g\rangle}{\|f\|\,\|g\|}$.
2. On restreint ce produit scalaire à $\mathbb{R}_2[X]$ (en identifiant un polynôme à la fonction associée sur $[0,1]$). Écris la matrice $S=\big(\langle X^i,X^j\rangle\big)_{0\leq i,j\leq 2}$, explique sans calcul de déterminant pourquoi elle est inversible, puis calcule $\langle 1+X,X^2\rangle$ de deux façons.

## Indices
1. Calcule $\langle f,g\rangle$, $\|f\|^2$ et $\|g\|^2$ séparément.
2. Le résultat est bien dans $[-1,1]$ : pourquoi ?
3. Pour la question 2, si $SY=0$, que vaut ${}^tYSY$ ?

## Étape clé
$\langle f,g\rangle=\frac12$, $\|f\|=1$, $\|g\|=\frac{1}{\sqrt3}$.

## Corrigé
**1.**
$$
\langle f,g\rangle=\int_0^1t\,\mathrm{d}t=\frac12,\qquad\|f\|^2=\int_0^11\,\mathrm{d}t=1,\qquad\|g\|^2=\int_0^1t^2\,\mathrm{d}t=\frac13.
$$
Donc
$$
\cos\theta=\frac{1/2}{1\times\frac{1}{\sqrt3}}=\frac{\sqrt3}{2},
$$
soit un angle de $\frac\pi6$ entre $f$ et $g$. L'inégalité de Cauchy-Schwarz garantit que ce quotient est dans $[-1,1]$.

**2.** $\langle X^i,X^j\rangle=\int_0^1t^{i+j}\,\mathrm{d}t=\frac{1}{i+j+1}$, donc
$$
S=\begin{pmatrix}1&\frac12&\frac13\\[2pt]\frac12&\frac13&\frac14\\[2pt]\frac13&\frac14&\frac15\end{pmatrix}.
$$
Si $P$ a pour coordonnées $Y$ dans la base $(1,X,X^2)$, alors $\|P\|^2={}^tYSY$. Si $SY=0$, on a ${}^tYSY=0$, donc $\|P\|=0$ et $P=0$ (caractère défini : un polynôme dont le carré est d'intégrale nulle sur $[0,1]$ s'annule sur $[0,1]$, donc est nul), c'est-à-dire $Y=0$. Le noyau de $S$ est réduit à $\{0\}$ : $S$ est inversible. (Son déterminant vaut $\frac{1}{2160}$ : il est petit, et $S$ est mal conditionnée, mais il n'est pas nul.)

Calcul de $\langle 1+X,X^2\rangle$ : directement, $\int_0^1(t^2+t^3)\,\mathrm{d}t=\frac13+\frac14=\frac{7}{12}$ ; matriciellement, avec $Y=(1,1,0)$ et $Z=(0,0,1)$, ${}^tYSZ=\frac13+\frac14=\frac{7}{12}$.

## Erreurs fréquentes
- Oublier la racine carrée dans $\|g\|=\sqrt{\langle g,g\rangle}$.
- Calculer $\int_0^1 t\,\mathrm{d}t$ comme $1$.
