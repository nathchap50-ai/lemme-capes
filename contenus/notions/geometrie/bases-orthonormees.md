---
id: bases-orthonormees
titre: "Orthogonalité, bases orthonormées, Gram-Schmidt"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-abstrait]]", "[[bases-dimension]]"]
ouvre_sur: ["[[matrices-symetriques-reelles]]", "[[projections-orthogonales]]", "[[orientation-produit-vectoriel]]", "[[isometries-vectorielles]]"]
voir_aussi: ["[[cauchy-schwarz]]", "[[transposition]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un espace préhilbertien réel, de produit scalaire $\langle\cdot,\cdot\rangle$ et de norme $\|\cdot\|$ (voir [[produit-scalaire-abstrait]]).

- $x$ et $y$ sont **orthogonaux** si $\langle x,y\rangle=0$. L'**orthogonal** d'une partie $A$ est $A^\perp=\{x\in E \mid \forall a\in A,\ \langle x,a\rangle=0\}$ ; c'est un sous-espace vectoriel.
- Une famille $(e_1,\dots,e_n)$ est **orthogonale** si $\langle e_i,e_j\rangle=0$ pour $i\neq j$, **orthonormée** si de plus $\|e_i\|=1$ pour tout $i$. Un espace euclidien est un espace préhilbertien réel de dimension finie.

## Énoncé

1. Une famille orthogonale de vecteurs **non nuls** est libre.
2. **Procédé de Gram-Schmidt.** Si $(u_1,\dots,u_n)$ est libre, il existe une unique famille orthonormée $(e_1,\dots,e_n)$ telle que, pour tout $k\in\llbracket 1,n\rrbracket$, $\mathrm{Vect}(e_1,\dots,e_k)=\mathrm{Vect}(u_1,\dots,u_k)$ et $\langle e_k,u_k\rangle>0$. On la construit par récurrence : $v_k=u_k-\sum_{i=1}^{k-1}\langle u_k,e_i\rangle e_i$ (non nul car la famille est libre), puis $e_k=v_k/\|v_k\|$.
3. Tout espace euclidien non réduit à $\{0\}$ admet une base orthonormée, et toute famille orthonormée se complète en une base orthonormée.
4. **Calculs en base orthonormée** $(e_1,\dots,e_n)$ : $x=\sum_{i=1}^{n}\langle x,e_i\rangle e_i$, $\langle x,y\rangle=\sum_{i=1}^{n}x_iy_i$, $\|x\|^2=\sum_{i=1}^{n}x_i^2$. Matriciellement, $\langle x,y\rangle={}^tXY$.
5. **Supplémentaire orthogonal.** Si $F$ est un sous-espace de dimension finie de $E$, alors $E=F\oplus F^\perp$ et $(F^\perp)^\perp=F$. Si $E$ est euclidien, $\dim F^\perp=\dim E-\dim F$.

## Exemples et contre-exemples

- Dans $\mathbb{R}^3$ usuel, Gram-Schmidt appliqué à $u_1=(1,1,0)$, $u_2=(1,0,1)$ donne $e_1=\frac{1}{\sqrt2}(1,1,0)$, $v_2=u_2-\frac12(1,1,0)=\left(\frac12,-\frac12,1\right)$, $e_2=\frac{1}{\sqrt6}(1,-1,2)$.
- Dans $\mathbb{R}^2$ muni de $\langle x,y\rangle=2x_1y_1+x_2y_2$, la base canonique est orthogonale mais pas orthonormée ($\|(1,0)\|=\sqrt2$), et $(1,1)$, $(1,-1)$ ne sont pas orthogonaux ($2-1=1$).
- Dans $E=C([0,1],\mathbb{R})$ muni de $\langle f,g\rangle=\int_0^1 fg$, le sous-espace $F$ des polynômes, de dimension infinie, vérifie $F^\perp=\{0\}$ (théorème de Weierstrass) ; donc $F\oplus F^\perp\neq E$ : l'hypothèse de dimension finie de $F$ est nécessaire.

## Erreurs classiques

- Utiliser la formule $\langle x,y\rangle=\sum x_iy_i$ dans une base qui n'est pas orthonormée.
- Dans Gram-Schmidt, projeter $u_k$ sur les $u_i$ au lieu des $e_i$ déjà construits, ou oublier de normaliser.
- Croire qu'une famille orthogonale est toujours libre (le vecteur nul est orthogonal à tout).

## À l'oral

Notion mise en jeu à l'oral bac+3 en algèbre bilinéaire ; elle prépare [[projections-orthogonales]] et [[isometries-vectorielles]].
