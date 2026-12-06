---
id: trigonometrie-par-les-complexes-calcul-1
type: calcul
titre: "Intégrer cos⁴ en linéarisant"
notions: [trigonometrie-par-les-complexes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\int_0^{\pi/2} \cos^4 x \,\mathrm{d}x = \frac{3\pi}{16}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Linéarise $\cos^4 x$.
2. En déduis $\displaystyle\int_0^{\pi/2} \cos^4 x \,\mathrm{d}x$.

## Indices
1. Écris $\cos^4 x = \frac{1}{16}\left(e^{ix} + e^{-ix}\right)^4$ et développe avec la formule du binôme.
2. Regroupe $e^{4ix}$ avec $e^{-4ix}$, et $e^{2ix}$ avec $e^{-2ix}$.
3. Que valent $\sin 2x$ et $\sin 4x$ en $0$ et en $\frac{\pi}{2}$ ?

## Étape clé
Obtenir $\cos^4 x = \frac{\cos 4x + 4\cos 2x + 3}{8}$.

## Corrigé
1. Par la formule du binôme,
$$
\cos^4 x = \frac{e^{4ix} + 4e^{2ix} + 6 + 4e^{-2ix} + e^{-4ix}}{16} = \frac{2\cos 4x + 8\cos 2x + 6}{16} = \frac{\cos 4x + 4\cos 2x + 3}{8} .
$$
Contrôle en $x = 0$ : $\frac{1 + 4 + 3}{8} = 1$.

2. Une primitive est $\frac{\sin 4x}{32} + \frac{\sin 2x}{4} + \frac{3x}{8}$. Comme $\sin 4x$ et $\sin 2x$ sont nuls en $0$ et en $\frac{\pi}{2}$,
$$
\int_0^{\pi/2} \cos^4 x \,\mathrm{d}x = \frac{3}{8} \cdot \frac{\pi}{2} = \frac{3\pi}{16} .
$$

## Erreurs fréquentes
- Oublier le coefficient $\binom{4}{2} = 6$ du terme constant.
- Se tromper dans la primitive de $\cos 4x$ : c'est $\frac{\sin 4x}{4}$, divisé ici par $8$.
