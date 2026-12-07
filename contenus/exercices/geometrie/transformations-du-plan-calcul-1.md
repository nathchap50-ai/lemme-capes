---
id: transformations-du-plan-calcul-1
type: calcul
titre: "Quart de tour, puis composée avec une translation"
notions: [transformations-du-plan]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '(-1\,;\,3)\text{ ; rotation de centre }(0\,;\,3)\text{ et d''angle }\frac\pi2'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé direct, détermine les coordonnées de l'image du point $A(3,1)$ par la rotation de centre $O$ et d'angle $\frac\pi2$ (sens direct).

Détermine ensuite l'expression analytique de la rotation $r$ de centre $\Omega(1,2)$ et d'angle $\frac\pi2$, puis la nature et les éléments caractéristiques de $r\circ t$, où $t$ est la translation de vecteur $\vec w(2,0)$.

## Indices
1. Le quart de tour direct envoie $\vec\imath$ sur $\vec\jmath$ et $\vec\jmath$ sur $-\vec\imath$.
2. Tu peux aussi utiliser les complexes : multiplier par $i$.
3. Pour $r\circ t$ : identifie sa partie linéaire, puis cherche un point fixe.

## Étape clé
$(x,y)\mapsto(-y,x)$.

## Corrigé
La rotation de centre $O$ et d'angle $\frac\pi2$ est linéaire et envoie $\vec\imath$ sur $\vec\jmath$ et $\vec\jmath$ sur $-\vec\imath$, donc $x\vec\imath+y\vec\jmath\mapsto x\vec\jmath-y\vec\imath$, soit $(x,y)\mapsto(-y,x)$. L'image de $A(3,1)$ est $A'(-1,3)$.

Vérification : $OA'=\sqrt{10}=OA$ et $\overrightarrow{OA}\cdot\overrightarrow{OA'}=-3+3=0$ ; en complexes, $i(3+i)=-1+3i$.

**Rotation de centre $\Omega$.** $M'=r(M)$ si et seulement si $\overrightarrow{\Omega M'}$ est l'image de $\overrightarrow{\Omega M}$ par le quart de tour vectoriel : $(x'-1,\ y'-2)=\big(-(y-2),\ x-1\big)$, donc $r(x,y)=(3-y,\ x+1)$.

**Composée.** $r\circ t(x,y)=r(x+2,\ y)=(3-y,\ x+3)$. Sa partie linéaire est encore $(x,y)\mapsto(-y,x)$, le quart de tour direct. Un point fixe vérifie $x=3-y$ et $y=x+3$, d'où $x=0$, $y=3$ : $\Omega'(0,3)$. Alors, pour tout $M$, $\overrightarrow{\Omega' M'}$ est l'image de $\overrightarrow{\Omega' M}$ par le quart de tour : $r\circ t$ est la rotation de centre $\Omega'(0,3)$ et d'angle $\frac\pi2$.

Contrôle en complexes : $r(z)=1+2i+i(z-1-2i)=iz+3+i$, $r\circ t(z)=iz+3+3i$, de point fixe $\frac{3+3i}{1-i}=3i$. Une rotation composée avec une translation est une rotation de même angle, mais de centre différent.

## Erreurs fréquentes
- Écrire $(y,-x)$, qui correspond au quart de tour indirect.
- Oublier de vérifier l'égalité des distances au centre et l'angle.
