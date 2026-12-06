---
id: projections-orthogonales
titre: "Projections orthogonales"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[bases-orthonormees]]", "[[homotheties-projections-symetries]]"]
ouvre_sur: []
voir_aussi: ["[[produit-scalaire-espace]]", "[[moindres-carres]]", "[[isometries-vectorielles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un espace préhilbertien réel et $F$ un sous-espace vectoriel de **dimension finie**. Alors $E=F\oplus F^\perp$ (voir [[bases-orthonormees]]) ; la **projection orthogonale** sur $F$ est la projection $p_F$ sur $F$ parallèlement à $F^\perp$. Pour $x\in E$, $p_F(x)$ est l'unique vecteur $y$ tel que $y\in F$ et $x-y\in F^\perp$.

## Énoncé

1. **Formule.** Si $(e_1,\dots,e_k)$ est une base orthonormée de $F$, alors $p_F(x)=\sum_{i=1}^{k}\langle x,e_i\rangle e_i$. Pour une droite $F=\mathbb{R}u$ avec $u\neq0$ : $p_F(x)=\dfrac{\langle x,u\rangle}{\|u\|^2}u$. Pour un hyperplan $H=u^\perp$ : $p_H(x)=x-\dfrac{\langle x,u\rangle}{\|u\|^2}u$.
2. **Distance à un sous-espace.** $p_F(x)$ est l'unique point de $F$ le plus proche de $x$ : pour tout $y\in F$, $\|x-y\|^2=\|x-p_F(x)\|^2+\|p_F(x)-y\|^2$ (Pythagore), donc $d(x,F)=\|x-p_F(x)\|$, et le minimum n'est atteint qu'en $y=p_F(x)$.
3. **Caractérisation.** Un projecteur $p$ de $E$ ($p\circ p=p$) est une projection orthogonale si et seulement si $\ker p\perp\mathrm{Im}\,p$, si et seulement si $\|p(x)\|\leq\|x\|$ pour tout $x$. En dimension finie, cela équivaut aussi à : la matrice de $p$ dans une base orthonormée est symétrique.
4. **Inégalité de Bessel** : $\|p_F(x)\|^2=\sum_{i=1}^{k}\langle x,e_i\rangle^2\leq\|x\|^2$.

Applications : distance d'un point à une droite ou à un plan, méthode des moindres carrés (voir [[moindres-carres]]), procédé de Gram-Schmidt ($v_k=u_k-p_{F_{k-1}}(u_k)$).

## Exemples et contre-exemples

- Dans $\mathbb{R}^3$ usuel, projection sur le plan $H:x+y+z=0$, de vecteur normal $u=(1,1,1)$ : $p_H(1,0,0)=(1,0,0)-\frac13(1,1,1)=\left(\frac23,-\frac13,-\frac13\right)$, et $d\big((1,0,0),H\big)=\frac{1}{\sqrt3}$.
- Dans $E=C([0,1],\mathbb{R})$ muni de $\langle f,g\rangle=\int_0^1fg$, la projection de $t\mapsto t$ sur les constantes est la constante $\int_0^1 t\,\mathrm{d}t=\frac12$.
- Dans $\mathbb{R}^2$ usuel, la projection $p$ sur $\mathbb{R}(1,0)$ parallèlement à $\mathbb{R}(1,1)$ s'écrit $p(a,b)=(a-b,0)$, de matrice $\begin{pmatrix}1&-1\\0&0\end{pmatrix}$, non symétrique : elle n'est pas orthogonale, et en effet $\|p(1,-1)\|=\|(2,0)\|=2>\sqrt2=\|(1,-1)\|$.

## Erreurs classiques

- Utiliser $\sum\langle x,e_i\rangle e_i$ avec une base de $F$ orthogonale mais non normée, ou non orthogonale.
- Oublier l'hypothèse « $F$ de dimension finie » hors du cadre euclidien.
- Confondre projection orthogonale et symétrie orthogonale ($s_F=2p_F-\mathrm{id}_E$).

## À l'oral

Programme spécifique bac+5 et programme bac+3 ; à l'oral bac+3, notion mise en jeu pour les problèmes de distance et d'approximation.
