---
id: isometries-espace
titre: "Isométries vectorielles de l'espace"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[isometries-plan]]", "[[orientation-produit-vectoriel]]"]
ouvre_sur: []
voir_aussi: ["[[isometries-vectorielles]]", "[[groupes-isometries-figures]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $E$ un espace euclidien orienté de dimension $3$ et $f\in O(E)$ ; on note $E_1=\ker(f-\mathrm{id}_E)$.

**1. Isométries directes : rotations.** Si $f\in SO(E)$ et $f\neq\mathrm{id}_E$, alors $E_1$ est une droite $\mathcal{D}$, l'**axe**. Si $u$ est un vecteur unitaire de $\mathcal{D}$ qui l'oriente, et $(u,v,w)$ une base orthonormée **directe**, la matrice de $f$ est

$$
\begin{pmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{pmatrix}.
$$

$f$ est la rotation d'axe $\mathcal{D}$ orienté par $u$ et d'angle $\theta$ (modulo $2\pi$). Remplacer $u$ par $-u$ change $\theta$ en $-\theta$. Pour $\theta=\pi$, $f$ est le **retournement** d'axe $\mathcal{D}$ (symétrie orthogonale par rapport à $\mathcal{D}$).

**2. Isométries indirectes.** Si $f\in O(E)\setminus SO(E)$, deux cas :

- $E_1$ est un plan $\mathcal{P}$ : $f$ est la **réflexion** de plan $\mathcal{P}$ ; matrice $\mathrm{diag}(-1,1,1)$ dans une base orthonormée $(u,v,w)$ avec $u\perp\mathcal{P}$. Si $n$ est un vecteur unitaire normal à $\mathcal{P}$ : $f(x)=x-2\langle x,n\rangle n$.
- $E_1=\{0\}$ : $f$ est une **anti-rotation**, composée commutative d'une rotation d'axe une droite $\mathcal{D}$ (égale à $\ker(f+\mathrm{id}_E)$ si $f\neq-\mathrm{id}_E$) et d'angle $\theta$ et de la réflexion de plan $\mathcal{D}^\perp$ ; dans une base orthonormée directe $(u,v,w)$ avec $u\in\mathcal{D}$, sa matrice est $\begin{pmatrix}-1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{pmatrix}$, avec $\theta\not\equiv0\pmod{2\pi}$ ($\theta=0$ redonnerait une réflexion). Le cas $\theta=\pi$ donne $f=-\mathrm{id}_E$. De façon équivalente, $-f$ est une rotation.

**3. Reconnaître une matrice $A\in O_3(\mathbb{R})$** donnée dans une base orthonormée directe.

1. Calculer $\det A=\pm1$.
2. Si $\det A=1$ et $A\neq I_3$ : l'axe est $\ker(A-I_3)$, orienté par un vecteur unitaire $u$ ; $\cos\theta=\frac{\mathrm{tr}A-1}{2}$ ; le signe de $\sin\theta$ est celui de $\det(u,x,Ax)$ pour un $x\notin\mathcal{D}$, puisque $\det(u,x,f(x))=\sin\theta\,\|x-\langle x,u\rangle u\|^2$.
3. Si $\det A=-1$ : $A$ est une réflexion si et seulement si $\mathrm{tr}A=1$ (son plan est alors $\ker(A-I_3)$) ; sinon c'est une anti-rotation, et l'on applique la méthode précédente à $-A$, qui est la rotation d'angle $\theta+\pi$ autour du même axe.

**Formule de la rotation** d'axe orienté par $u$ unitaire et d'angle $\theta$ : $f(x)=\cos\theta\,x+(1-\cos\theta)\langle x,u\rangle u+\sin\theta\,u\wedge x$ (voir [[orientation-produit-vectoriel]]).

## Exemples et contre-exemples

- $A=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ ($Ae_1=e_2$, $Ae_2=e_3$, $Ae_3=e_1$) : $\det A=1$, $\mathrm{tr}A=0$ donc $\cos\theta=-\frac12$ ; l'axe est dirigé par $u=\frac{1}{\sqrt3}(1,1,1)$ ; $\det(u,e_1,e_2)=\frac{1}{\sqrt3}>0$, donc $\theta=\frac{2\pi}{3}$.
- $\mathrm{diag}(1,-1,-1)$ est le retournement d'axe $\mathbb{R}e_1$, de déterminant $1$ : en dimension $3$, une symétrie orthogonale par rapport à une droite est une rotation, pas une réflexion.
- $-I_3$ est indirecte (déterminant $-1$) mais n'est pas une réflexion : aucun vecteur non nul n'est fixe.

## Erreurs classiques

- Donner l'angle par $\cos\theta=\frac{\mathrm{tr}A-1}{2}$ sans déterminer le signe de $\sin\theta$, ou sans avoir orienté l'axe.
- Croire qu'une isométrie de déterminant $-1$ est toujours une réflexion.
- Appliquer la méthode dans une base orthonormée indirecte ou non orthonormée.

## À l'oral

Programme spécifique bac+5 et programme bac+3 (isométries en dimension $3$) ; à l'oral bac+3, notion mise en jeu, avec les groupes d'isométries des solides (voir [[groupes-isometries-figures]]).
