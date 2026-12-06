---
id: complexes-geometrie-demo-1
type: demonstration
titre: "Critère du triangle équilatéral"
notions: [complexes-geometrie]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, on pose $j=e^{2i\pi/3}$. Un triangle $ABC$ est dit équilatéral direct si $AB=AC$ et $(\overrightarrow{AB},\overrightarrow{AC})\equiv\frac\pi3\pmod{2\pi}$. Démontre que $ABC$ est équilatéral direct si et seulement si $a+jb+j^2c=0$.

## Indices
1. Traduis la définition par une rotation de centre $A$.
2. Vérifie que $e^{i\pi/3}=-j^2$ et que $1+j+j^2=0$.

## Étape clé
$c-a=e^{i\pi/3}(b-a)=-j^2(b-a)$.

## Corrigé
$ABC$ est équilatéral direct si et seulement si $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac\pi3$ (avec $B\neq A$), c'est-à-dire
$$
c-a=e^{i\pi/3}(b-a).
$$
Or $-j^2=e^{i\pi}e^{4i\pi/3}=e^{7i\pi/3}=e^{i\pi/3}$. La condition s'écrit donc $c-a+j^2(b-a)=0$, soit $c+j^2b-(1+j^2)a=0$. Comme $1+j+j^2=0$, on a $-(1+j^2)=j$, d'où
$$
c+j^2b+ja=0.
$$
En multipliant par $j^2$ (non nul) et en utilisant $j^3=1$ : $j^2c+jb+a=0$, c'est-à-dire $a+jb+j^2c=0$. Toutes les étapes sont des équivalences.

Remarque : si $a=b$, la condition donne $(1+j)a+j^2c=0$, soit $-j^2a+j^2c=0$, donc $c=a$ ; le cas dégénéré d'un triangle réduit à un point vérifie aussi la relation, qu'on exclut en supposant $A$, $B$, $C$ distincts.

## Erreurs fréquentes
- Utiliser $e^{i\pi/3}=j$ : $j$ correspond à l'angle $\frac{2\pi}{3}$.
- Oublier que l'équivalence avec la rotation suppose $B\neq A$.
