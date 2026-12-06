---
id: cercle-equation
titre: "Équations de cercles"
domaine: geometrie
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-plan]]"]
ouvre_sur: []
voir_aussi: ["[[equations-droites]]", "[[angle-inscrit-angle-au-centre]]", "[[trinome-second-degre]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Le plan est muni d'un repère **orthonormé**.

1. Le cercle $\mathcal{C}$ de centre $\Omega(a,b)$ et de rayon $r>0$ a pour équation $(x-a)^2+(y-b)^2=r^2$.
2. **Réciproque.** L'ensemble des points $M(x,y)$ tels que $x^2+y^2-2ax-2by+c=0$ est, en posant $k=a^2+b^2-c$ : le cercle de centre $\Omega(a,b)$ et de rayon $\sqrt k$ si $k>0$ ; le point $\Omega$ si $k=0$ ; l'ensemble vide si $k<0$. On le voit en complétant les carrés (forme canonique, comme pour le [[trinome-second-degre]]).
3. **Cercle de diamètre $[AB]$** ($A\neq B$) : c'est l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$, d'où l'équation $(x-x_A)(x-x_B)+(y-y_A)(y-y_B)=0$ (voir [[produit-scalaire-plan]]).
4. **Tangente.** La tangente à $\mathcal{C}$ en un point $T$ du cercle est la droite passant par $T$ et orthogonale à $\overrightarrow{\Omega T}$ : c'est l'ensemble des $M$ tels que $\overrightarrow{\Omega T}\cdot\overrightarrow{TM}=0$. Une droite est tangente à $\mathcal{C}$ si et seulement si sa distance à $\Omega$ vaut $r$.

En classe de première (spécialité), ces équations sont établies à l'aide du produit scalaire ; l'intersection d'une droite et d'un cercle se ramène à une équation du second degré.

## Exemples et contre-exemples

- $x^2+y^2-4x+6y+9=0$ s'écrit $(x-2)^2+(y+3)^2=4$ : cercle de centre $(2,-3)$ et de rayon $2$.
- $x^2+y^2-2x+5=0$ s'écrit $(x-1)^2+y^2=-4$ : ensemble vide.
- $x^2+4y^2=4$ n'est pas l'équation d'un cercle (les coefficients de $x^2$ et $y^2$ diffèrent) : c'est une ellipse.

## Erreurs classiques

- Lire le rayon $r^2$ au lieu de $r$, ou le centre $(-a,-b)$ au lieu de $(a,b)$ dans $(x-a)^2+(y-b)^2=r^2$.
- Conclure qu'une équation $x^2+y^2+\alpha x+\beta y+\gamma=0$ définit toujours un cercle, sans étudier le signe de $k$.
- Utiliser ces équations dans un repère qui n'est pas orthonormé : la distance n'y est plus donnée par $\sqrt{x^2+y^2}$.

## À l'oral

Leçon 19 (produit scalaire dans le plan) et leçon 12 (repérage).
