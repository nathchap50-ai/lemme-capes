---
id: types-de-raisonnement-demo-1
type: demonstration
titre: "Partie paire et partie impaire d'une fonction"
notions: [types-de-raisonnement]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [synthese-oubliee]
origine: lemme
relecture: a-relire
---

## Énoncé
Démontre, par analyse-synthèse, que toute fonction $f : \mathbb{R} \to \mathbb{R}$ s'écrit de façon unique $f = p + i$, avec $p$ paire et $i$ impaire.

## Indices
1. Analyse : suppose $f = p + i$ et écris l'égalité en $x$ et en $-x$.
2. Résous le système obtenu pour trouver $p(x)$ et $i(x)$.
3. Synthèse : vérifie que les fonctions trouvées conviennent.

## Étape clé
Le système $f(x) = p(x) + i(x)$, $f(-x) = p(x) - i(x)$ détermine $p(x)$ et $i(x)$.

## Corrigé
**Analyse.** Supposons $f = p + i$ avec $p$ paire et $i$ impaire. Pour tout réel $x$,
$$
f(x) = p(x) + i(x), \qquad f(-x) = p(x) - i(x) .
$$
En additionnant et en soustrayant, $p(x) = \frac{f(x) + f(-x)}{2}$ et $i(x) = \frac{f(x) - f(-x)}{2}$. Si une telle décomposition existe, elle est donc unique.

**Synthèse.** Posons, pour tout réel $x$, $p(x) = \frac{f(x) + f(-x)}{2}$ et $i(x) = \frac{f(x) - f(-x)}{2}$. Alors :
- $p(-x) = \frac{f(-x) + f(x)}{2} = p(x)$ : $p$ est paire ;
- $i(-x) = \frac{f(-x) - f(x)}{2} = -i(x)$ : $i$ est impaire ;
- $p(x) + i(x) = f(x)$.

La décomposition existe donc, et elle est unique.

Exemple : pour $f = \exp$, on obtient $p = \cosh$ et $i = \sinh$.

## Erreurs fréquentes
- S'arrêter après l'analyse : on n'a alors prouvé que l'unicité.
- Oublier de vérifier, dans la synthèse, que $p$ est paire et $i$ impaire.
