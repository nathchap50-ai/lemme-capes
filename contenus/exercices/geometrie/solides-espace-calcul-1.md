---
id: solides-espace-calcul-1
type: calcul
titre: "Section d'une boule par un plan"
notions: [solides-espace]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [sphere-et-boule]
reponse: '144\pi'
origine: lemme
relecture: a-relire
---

## Énoncé
Une boule de centre $O$ et de rayon $13$ cm est coupée par un plan situé à $5$ cm de $O$. Calcule l'aire, en cm², de la section obtenue.

## Indices
1. Soit $H$ le projeté orthogonal de $O$ sur le plan et $M$ un point du bord de la section : quelle est la nature du triangle $OHM$ ?
2. La section d'une boule est un disque.

## Étape clé
$HM^2=OM^2-OH^2=169-25$.

## Corrigé
Soit $H$ le projeté orthogonal de $O$ sur le plan : $OH=5$. Pour tout point $M$ de la sphère situé dans le plan, le triangle $OHM$ est rectangle en $H$, donc $HM^2=13^2-5^2=144$ et $HM=12$. La section de la sphère est le cercle de centre $H$ et de rayon $12$ ; celle de la boule est le disque correspondant, d'aire
$$
\pi\times 12^2=144\pi\text{ cm}^2\approx 452{,}4\text{ cm}^2.
$$

## Erreurs fréquentes
- Prendre le rayon de la boule ($13$) pour rayon de la section.
- Calculer $13-5=8$ au lieu d'appliquer le théorème de Pythagore.
