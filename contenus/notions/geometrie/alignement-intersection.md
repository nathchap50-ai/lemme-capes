---
id: alignement-intersection
titre: "Problèmes d'alignement, de parallélisme et d'intersection"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[equations-droites]]"]
ouvre_sur: []
voir_aussi: ["[[vecteurs-plan]]", "[[droites-plans-espace]]", "[[theoreme-thales]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Dans le plan ou l'espace, les problèmes d'alignement, de parallélisme et d'intersection se ramènent à quelques critères, chacun valable sous des hypothèses précises.

- **Alignement.** Trois points $A$, $B$, $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. Dans un repère du plan, avec $\overrightarrow{AB}\begin{pmatrix}x\\y\end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix}x'\\y'\end{pmatrix}$, cela équivaut à $\det(\overrightarrow{AB},\overrightarrow{AC}) = xy'-x'y = 0$ (le repère n'a pas besoin d'être orthonormé).
- **Parallélisme.** Deux droites sont parallèles si et seulement si elles ont des vecteurs directeurs colinéaires ; les droites d'équations $ax+by+c=0$ et $a'x+b'y+c'=0$ sont parallèles si et seulement si $ab'-a'b=0$. Avec la convention du lycée, deux droites confondues sont parallèles.
- **Intersection dans le plan.** Deux droites non parallèles du plan sont sécantes en un unique point, obtenu en résolvant un système linéaire $2\times 2$ de déterminant non nul (voir [[equations-droites]]).
- **Intersection dans l'espace.** Deux droites de l'espace peuvent être sécantes, parallèles ou **non coplanaires** ; une droite et un plan sont sécants en un point, ou la droite est parallèle au plan (incluse ou disjointe) ; deux plans distincts non parallèles se coupent selon une droite (voir [[droites-plans-espace]]).

Autres outils classiques : [[theoreme-thales]] et sa réciproque, les configurations de transformations (une homothétie conserve l'alignement), les [[barycentres]], la réciproque du théorème de Ménélaüs, les nombres complexes ($A$, $B$, $C$ distincts alignés si et seulement si $\frac{c-a}{b-a}\in\mathbb{R}$).

## Exemples et contre-exemples

- $A(1,2)$, $B(3,5)$, $C(7,11)$ : $\overrightarrow{AB}\begin{pmatrix}2\\3\end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix}6\\9\end{pmatrix}$, $2\times 9-6\times 3=0$ : les points sont alignés.
- Dans un cube $ABCDEFGH$ (face $ABCD$ en bas, $E$ au-dessus de $A$), les droites $(AB)$ et $(CG)$ ne sont ni parallèles ni sécantes : elles sont non coplanaires. Dans l'espace, « non parallèles » n'implique pas « sécantes ».

## Erreurs classiques

- Conclure à un alignement à partir d'une figure ou d'une mesure à la règle, ou à partir de valeurs approchées de coefficients directeurs.
- Transposer à l'espace le résultat plan « deux droites non parallèles sont sécantes ».
- Utiliser le coefficient directeur sans traiter les droites verticales ($x=k$).
- Confondre « parallèles » et « disjointes » : deux droites confondues sont parallèles.

## À l'oral

Leçons 22 (alignement, parallélisme) et 23 (intersection) ; la variété des méthodes (vecteurs, coordonnées, transformations, barycentres, complexes) est attendue dans le plan.
