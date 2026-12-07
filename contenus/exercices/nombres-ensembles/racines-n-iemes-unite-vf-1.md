---
id: racines-n-iemes-unite-vf-1
type: vrai-faux
titre: "Le produit des racines n-ièmes de l'unité"
notions: [racines-n-iemes-unite]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout entier $n \geq 1$, le produit des racines $n$-ièmes de l'unité vaut $1$.

## Indices
1. Teste $n = 2$.
2. Dans le cas général, écris le produit des $e^{2ik\pi/n}$ comme une seule exponentielle.

## Étape clé
Calculer $\prod_{k=0}^{n-1} e^{2ik\pi/n} = e^{\frac{2i\pi}{n} \sum_{k=0}^{n-1} k}$.

## Corrigé
**Faux.** Pour $n = 2$, $\mathbb{U}_2 = \{1, -1\}$ et le produit vaut $-1$.

Dans le cas général,
$$
\prod_{k=0}^{n-1} e^{2ik\pi/n} = \exp\left(\frac{2i\pi}{n} \cdot \frac{n(n-1)}{2}\right) = e^{i\pi(n-1)} = (-1)^{n-1} .
$$
Le produit vaut $1$ si $n$ est impair et $-1$ si $n$ est pair.

Pour plus tard, on peut aussi le voir avec les [[relations-coefficients-racines|relations entre coefficients et racines]] : $z^n - 1 = \prod_{k=0}^{n-1} (z - \omega^k)$, et le terme constant donne $(-1)^n \prod \omega^k = -1$.

## Erreurs fréquentes
- Conclure à partir de $n = 1$ ou $n = 3$ seulement.
- Confondre avec la somme des racines, qui est nulle pour $n \geq 2$.
