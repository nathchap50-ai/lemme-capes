---
id: fonctions-trigonometriques-critique-1
type: critique
titre: "Une équation cos = cos résolue à moitié"
notions: [fonctions-trigonometriques]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [cos-egal-oubli-oppose]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout dans $[0, \pi]$ l'équation $\cos(3x) = \cos x$. Repère l'erreur et donne l'ensemble correct des solutions.

## Raisonnement
1. On cherche les $x \in [0, \pi]$ tels que $\cos(3x) = \cos x$.
2. Deux réels ont le même cosinus si et seulement s'ils sont égaux à $2\pi$ près, donc $3x = x + 2k\pi$ avec $k \in \mathbb{Z}$.
3. Donc $2x = 2k\pi$, soit $x = k\pi$, $k \in \mathbb{Z}$.
4. Dans $[0, \pi]$, les solutions sont $0$ et $\pi$.

## Indices
1. Teste $x = \frac{\pi}{2}$ dans l'équation de départ.
2. Sur le cercle trigonométrique, quels points ont la même abscisse que $M(b)$ ?

## Étape clé
Deux points du cercle ont la même abscisse quand ils sont confondus **ou symétriques par rapport à l'axe des abscisses** : d'où la seconde famille $a \equiv -b \ [2\pi]$.

## Corrigé
**La ligne 2 est fausse.** On a $\cos a = \cos b \iff a \equiv b \ [2\pi]$ ou $a \equiv -b \ [2\pi]$. L'élève a oublié la seconde famille. Par exemple $x = \frac{\pi}{2}$ est solution ($\cos\frac{3\pi}{2} = 0 = \cos\frac{\pi}{2}$) et n'est pas trouvé.

**Correction.** $\cos(3x) = \cos x$ équivaut à :
- $3x = x + 2k\pi$, soit $x = k\pi$ ($k \in \mathbb{Z}$) ;
- ou $3x = -x + 2k\pi$, soit $x = \frac{k\pi}{2}$ ($k \in \mathbb{Z}$).

Le second ensemble contient le premier. Dans $[0, \pi]$, les solutions sont $0$, $\frac{\pi}{2}$ et $\pi$.

## Erreurs fréquentes
- Corriger en ajoutant la seconde famille, mais écrire $x = \frac{k\pi}{4}$ (division par $4$ du seul terme $2k\pi$ mal faite).
- Lister deux fois les solutions communes aux deux familles.
