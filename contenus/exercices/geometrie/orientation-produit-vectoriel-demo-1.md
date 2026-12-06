---
id: orientation-produit-vectoriel-demo-1
type: demonstration
titre: "Premières propriétés du produit vectoriel"
notions: [orientation-produit-vectoriel]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
$E$ est un espace euclidien orienté de dimension $3$. Pour $x,y\in E$, $x\wedge y$ est l'unique vecteur tel que $\langle x\wedge y,z\rangle=[x,y,z]$ pour tout $z\in E$. Démontre que :

1. $x\wedge y$ est orthogonal à $x$ et à $y$ ;
2. $x\wedge y=0$ si et seulement si $x$ et $y$ sont colinéaires ;
3. si $x$ et $y$ ne sont pas colinéaires, $(x,y,x\wedge y)$ est une base directe.

## Indices
1. Que vaut un déterminant dont deux colonnes sont égales ?
2. Si $(x,y)$ est libre, complète-la en une base.
3. Calcule $[x,y,x\wedge y]$.

## Étape clé
$[x,y,x\wedge y]=\langle x\wedge y,x\wedge y\rangle=\|x\wedge y\|^2$.

## Corrigé
1. $\langle x\wedge y,x\rangle=[x,y,x]=0$, car un déterminant ayant deux colonnes égales est nul. De même $\langle x\wedge y,y\rangle=[x,y,y]=0$.

2. Si $x$ et $y$ sont colinéaires, la famille $(x,y,z)$ est liée pour tout $z$, donc $[x,y,z]=0$ pour tout $z$ : $x\wedge y$ est orthogonal à tout vecteur, en particulier à lui-même, donc nul. Réciproquement, si $(x,y)$ est libre, on la complète en une base $(x,y,w)$ ; alors $\langle x\wedge y,w\rangle=[x,y,w]\neq 0$, donc $x\wedge y\neq 0$.

3. Si $(x,y)$ est libre, $[x,y,x\wedge y]=\|x\wedge y\|^2>0$ d'après 2. Le déterminant de $(x,y,x\wedge y)$ dans une base orthonormée directe est non nul, donc c'est une base, et il est strictement positif, donc elle est directe.

## Erreurs fréquentes
- Utiliser la formule en coordonnées pour démontrer ces propriétés, ce qui suppose déjà le lien entre définition intrinsèque et coordonnées.
- Oublier, au point 3, de justifier que $(x,y,x\wedge y)$ est une base avant de parler d'orientation.
