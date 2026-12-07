---
id: matrices-equivalentes-semblables-demo-2
type: demonstration
titre: "Réduction des matrices 2 × 2 non scalaires"
notions: [elements-propres, matrices-equivalentes-semblables]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [invariants-suffisants-similitude]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A\in\mathcal{M}_2(\mathbb{K})$, de trace $t$ et de déterminant $d$, et $f$ l'endomorphisme de $\mathbb{K}^2$ canoniquement associé.
1. Vérifie par le calcul que $A^2-tA+dI_2=0$.
2. Montre que si tout vecteur non nul de $\mathbb{K}^2$ est vecteur propre de $f$, alors $f$ est une homothétie.
3. On suppose $A$ non scalaire. Montre qu'il existe $x\in\mathbb{K}^2$ tel que $(x,f(x))$ soit une base, et que $A$ est semblable à $C=\begin{pmatrix}0&-d\\1&t\end{pmatrix}$.
4. En déduire que deux matrices non scalaires de $\mathcal{M}_2(\mathbb{K})$ sont semblables si et seulement si elles ont même trace et même déterminant.

## Indices
1. Pour la question 2, prends $x,y$ non colinéaires avec $f(x)=ax$, $f(y)=by$, $f(x+y)=c(x+y)$.
2. Pour la question 3, applique la contraposée de la question 2.
3. Calcule $f\big(f(x)\big)$ avec la question 1.

## Étape clé
Choisir un vecteur $x$ qui n'est pas propre : alors $(x,f(x))$ est libre, et la relation $A^2=tA-dI_2$ donne la seconde colonne de la matrice dans cette base.

## Corrigé
**1.** Pour $A=\begin{pmatrix}a&b\\c&e\end{pmatrix}$, $t=a+e$ et $d=ae-bc$ :
$$
A^2=\begin{pmatrix}a^2+bc&b(a+e)\\c(a+e)&bc+e^2\end{pmatrix},\qquad tA=\begin{pmatrix}a^2+ae&b(a+e)\\c(a+e)&ae+e^2\end{pmatrix},
$$
d'où $A^2-tA=\begin{pmatrix}bc-ae&0\\0&bc-ae\end{pmatrix}=-dI_2$.

**2.** Soit $(x,y)$ une base. Par hypothèse $f(x)=ax$, $f(y)=by$ et $f(x+y)=c(x+y)$. Alors $ax+by=cx+cy$, et la liberté donne $a=c=b$. Donc $f$ vaut $a\,\mathrm{id}$ sur la base $(x,y)$, donc partout.

**3.** Si $A$ n'est pas scalaire, $f$ n'est pas une homothétie ; d'après la question 2, il existe $x\neq 0$ qui n'est pas vecteur propre, c'est-à-dire tel que $(x,f(x))$ soit libre : c'est une base de $\mathbb{K}^2$. Par la question 1, $f^2(x)=tf(x)-dx$. La matrice de $f$ dans la base $(x,f(x))$ a donc pour colonnes $(0,1)$ (coordonnées de $f(x)$) et $(-d,t)$ (coordonnées de $f(f(x))$) : c'est $C$. Ainsi $A$ est semblable à $C$.

**4.** Deux matrices semblables ont même trace et même déterminant. Réciproquement, deux matrices non scalaires de même trace $t$ et même déterminant $d$ sont toutes deux semblables à la même matrice $C$, donc semblables entre elles (la similitude est une relation d'équivalence).

## Erreurs fréquentes
- Oublier l'hypothèse « non scalaire » : $I_2$ et $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont même trace et même déterminant sans être semblables.
