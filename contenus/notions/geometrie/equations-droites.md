---
id: equations-droites
titre: "Équations de droites du plan"
domaine: geometrie
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[vecteurs-plan]]"]
ouvre_sur: ["[[alignement-intersection]]"]
voir_aussi: ["[[reperage]]", "[[cercle-equation]]", "[[systemes-lineaires]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Le plan est muni d'un repère $(O;\vec\imath,\vec\jmath)$, quelconque sauf mention contraire.

1. **Équation cartésienne.** Toute droite admet une équation de la forme $ax+by+c=0$ avec $(a,b)\neq(0,0)$ ; réciproquement, une telle équation définit une droite, de vecteur directeur $\vec u\begin{pmatrix}-b\\a\end{pmatrix}$. Deux équations définissent la même droite si et seulement si elles sont proportionnelles.
2. **Équation réduite.** Une droite non parallèle à l'axe des ordonnées a une unique équation de la forme $y=mx+p$ ($m$ : coefficient directeur, $p$ : ordonnée à l'origine) ; une droite parallèle à l'axe des ordonnées a une équation $x=k$. Si $A(x_A,y_A)$ et $B(x_B,y_B)$ avec $x_A\neq x_B$, alors $m=\frac{y_B-y_A}{x_B-x_A}$.
3. **Droite par un point et un vecteur directeur.** $M(x,y)$ appartient à la droite passant par $A$ et dirigée par $\vec u\begin{pmatrix}\alpha\\\beta\end{pmatrix}$ si et seulement si $\det(\overrightarrow{AM},\vec u)=\beta(x-x_A)-\alpha(y-y_A)=0$.
4. **En repère orthonormé.** Le vecteur $\vec n\begin{pmatrix}a\\b\end{pmatrix}$ est **normal** à la droite $\mathcal{D}:ax+by+c=0$, et la distance d'un point $M_0(x_0,y_0)$ à $\mathcal{D}$ vaut $\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$. Deux droites de coefficients directeurs $m$ et $m'$ sont perpendiculaires si et seulement si $mm'=-1$.

Au lycée, équations réduite et cartésienne et vecteur directeur sont vus en seconde, le vecteur normal en première avec le produit scalaire. La résolution d'un système de deux équations linéaires correspond à l'intersection de deux droites (voir [[alignement-intersection]]).

## Exemples et contre-exemples

- Droite passant par $A(1,2)$ et $B(3,-2)$ : $\overrightarrow{AB}\begin{pmatrix}2\\-4\end{pmatrix}$, d'où $-4(x-1)-2(y-2)=0$, soit $2x+y-4=0$, ou $y=-2x+4$.
- La droite $x=3$ n'a pas d'équation réduite de la forme $y=mx+p$.
- Distance de $O$ à $3x+4y-10=0$ en repère orthonormé : $\frac{|-10|}{5}=2$.

## Erreurs classiques

- Lire $\begin{pmatrix}a\\b\end{pmatrix}$ comme vecteur directeur de $ax+by+c=0$ (c'est un vecteur normal en repère orthonormé ; un vecteur directeur est $\begin{pmatrix}-b\\a\end{pmatrix}$).
- Utiliser $mm'=-1$ ou le vecteur normal dans un repère qui n'est pas orthonormé.
- Parler de « l'équation cartésienne » d'une droite, alors qu'elle n'est définie qu'à un facteur non nul près.

## À l'oral

Leçon 12 (repérage) et leçons 22–23 (alignement, intersection).
