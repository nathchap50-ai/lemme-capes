---
id: vecteurs-plan-calcul-1
type: calcul
titre: "Colinéarité et décomposition par déterminants"
notions: [vecteurs-plan]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [colinearite-par-quotients]
reponse: 'm\in\{-4\,;\,4\}\text{ ; }\vec w=\frac16\vec u+\frac13\vec v'
origine: lemme
relecture: a-relire
---

## Énoncé
On travaille dans une base du plan.

1. On considère $\vec u(m,2)$ et $\vec v(8,m)$, où $m$ est un réel. Détermine toutes les valeurs de $m$ pour lesquelles $\vec u$ et $\vec v$ sont colinéaires.
2. Soient $\vec u$ et $\vec v$ deux vecteurs non colinéaires et $\vec w$ un vecteur quelconque. Démontre que
$$
\vec w=\frac{\det(\vec w,\vec v)}{\det(\vec u,\vec v)}\,\vec u+\frac{\det(\vec u,\vec w)}{\det(\vec u,\vec v)}\,\vec v .
$$
3. Application : pour $m=2$, écris $\vec w(3,1)$ dans la base $(\vec u,\vec v)$ de la question 1.

## Indices
1. Utilise le déterminant plutôt que des quotients.
2. L'équation obtenue est du second degré.
3. Pour la question 2, écris $\vec w=a\vec u+b\vec v$ et calcule $\det(\vec w,\vec v)$ : quel terme disparaît ?

## Étape clé
$\det(\vec u,\vec v)=m^2-16$. Pour la décomposition : le déterminant est linéaire en chaque vecteur et $\det(\vec v,\vec v)=0$.

## Corrigé
**1.** $\vec u$ et $\vec v$ sont colinéaires si et seulement si $\det(\vec u,\vec v)=m\times m-8\times 2=m^2-16=0$, soit $m=4$ ou $m=-4$.

Vérification : pour $m=4$, $\vec v(8,4)=2\vec u$ avec $\vec u(4,2)$ ; pour $m=-4$, $\vec v(8,-4)=-2\vec u$ avec $\vec u(-4,2)$.

**2.** Comme $\vec u$ et $\vec v$ ne sont pas colinéaires, ils forment une base et $\det(\vec u,\vec v)\neq 0$. Écrivons $\vec w=a\vec u+b\vec v$. L'expression $\det(\vec u,\vec v)=xy'-x'y$ est linéaire par rapport à chacun des deux vecteurs, et $\det(\vec v,\vec v)=\det(\vec u,\vec u)=0$. Donc
$$
\det(\vec w,\vec v)=a\det(\vec u,\vec v)+b\det(\vec v,\vec v)=a\det(\vec u,\vec v),\qquad \det(\vec u,\vec w)=a\det(\vec u,\vec u)+b\det(\vec u,\vec v)=b\det(\vec u,\vec v),
$$
et l'on divise par $\det(\vec u,\vec v)\neq 0$. Ce sont les formules de Cramer du système $a\vec u+b\vec v=\vec w$.

**3.** Pour $m=2$ : $\vec u(2,2)$, $\vec v(8,2)$, $\det(\vec u,\vec v)=4-16=-12\neq 0$. Avec $\vec w(3,1)$ : $\det(\vec w,\vec v)=6-8=-2$ et $\det(\vec u,\vec w)=2-6=-4$. Donc $\vec w=\frac{-2}{-12}\vec u+\frac{-4}{-12}\vec v=\frac16\vec u+\frac13\vec v$. Vérification : $\frac16(2,2)+\frac13(8,2)=(3,1)$.

## Erreurs fréquentes
- Écrire $\frac8m=\frac m2$ et oublier le cas $m=0$ (ici sans conséquence, mais la méthode est fragile).
- Ne garder que la solution positive $m=4$.
