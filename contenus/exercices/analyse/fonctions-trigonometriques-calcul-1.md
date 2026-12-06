---
id: fonctions-trigonometriques-calcul-1
type: calcul
titre: "Résoudre cos(2x) = sin x"
notions: [fonctions-trigonometriques]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [cos-egal-oubli-oppose]
reponse: '\left\{\frac{\pi}{6}, \frac{5\pi}{6}, \frac{3\pi}{2}\right\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $[0, 2\pi[$ l'équation $\cos(2x) = \sin x$.

## Indices
1. Exprime $\cos(2x)$ à l'aide de $\sin x$ seulement.
2. Pose $s = \sin x$ : tu obtiens une équation du second degré.
3. Pour chaque valeur de $s$, cherche tous les $x \in [0, 2\pi[$ tels que $\sin x = s$ (il y en a en général deux).

## Étape clé
Pour $\sin x = \frac12$, ne pas oublier la seconde solution $\pi - \frac{\pi}{6}$.

## Corrigé
Pour tout réel $x$, $\cos(2x) = 1 - 2\sin^2 x$. L'équation équivaut à $2\sin^2 x + \sin x - 1 = 0$. Avec $s = \sin x$ : $2s^2 + s - 1 = 0$, de discriminant $9$, de racines $s = \frac{-1 + 3}{4} = \frac12$ et $s = \frac{-1 - 3}{4} = -1$.

- $\sin x = \frac12 \iff x \equiv \frac{\pi}{6}$ ou $x \equiv \pi - \frac{\pi}{6} = \frac{5\pi}{6} \ [2\pi]$ : dans $[0, 2\pi[$, $x = \frac{\pi}{6}$ ou $x = \frac{5\pi}{6}$.
- $\sin x = -1 \iff x \equiv -\frac{\pi}{2} \ [2\pi]$ : dans $[0, 2\pi[$, $x = \frac{3\pi}{2}$.

L'ensemble des solutions est $\left\{\frac{\pi}{6}, \frac{5\pi}{6}, \frac{3\pi}{2}\right\}$.

*Vérification* : $\cos\frac{\pi}{3} = \frac12 = \sin\frac{\pi}{6}$ ; $\cos\frac{5\pi}{3} = \frac12 = \sin\frac{5\pi}{6}$ ; $\cos(3\pi) = -1 = \sin\frac{3\pi}{2}$.

*Autre méthode* : $\sin x = \cos\left(\frac{\pi}{2} - x\right)$, puis $2x \equiv \pm\left(\frac{\pi}{2} - x\right) \ [2\pi]$, ce qui donne $x \equiv \frac{\pi}{6} \ \left[\frac{2\pi}{3}\right]$ ou $x \equiv -\frac{\pi}{2} \ [2\pi]$ : on retrouve les trois mêmes solutions.

## Erreurs fréquentes
- Garder une seule solution pour $\sin x = \frac12$.
- Utiliser $\cos(2x) = 2\cos^2 x - 1$, qui mélange $\cos$ et $\sin$ et complique la résolution.
- Dans la seconde méthode, oublier que $3x \equiv \frac{\pi}{2} \ [2\pi]$ donne $x \equiv \frac{\pi}{6} \ \left[\frac{2\pi}{3}\right]$ : trois valeurs dans $[0, 2\pi[$, à savoir $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{3\pi}{2}$.
