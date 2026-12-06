---
id: integrale-segment-vf-1
type: vrai-faux
titre: "Intégrale du produit"
notions: [integrale-segment]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Pour toutes fonctions $f$ et $g$ continues sur $[0,1]$,

$$
\int_0^1 f(x)g(x)\,\mathrm{d}x=\left(\int_0^1 f(x)\,\mathrm{d}x\right)\left(\int_0^1 g(x)\,\mathrm{d}x\right).
$$

Justifie ta réponse.

## Indices
1. L'intégrale est linéaire : elle respecte les sommes et les multiplications par une constante. Le produit de deux fonctions n'en fait pas partie.
2. Essaie avec $f=g$ égale à la fonction identité.
3. Calcule $\int_0^1 x^2\,\mathrm{d}x$ et $\left(\int_0^1 x\,\mathrm{d}x\right)^2$.

## Étape clé
Reconnaître qu'aucune propriété de l'intégrale ne porte sur le produit, puis produire un contre-exemple explicite et calculé.

## Corrigé
L'assertion est **fausse**. Prenons $f=g:x\mapsto x$, continues sur $[0,1]$. D'une part

$$
\int_0^1 x\cdot x\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^1=\frac13 .
$$

D'autre part $\int_0^1 x\,\mathrm{d}x=\frac12$, donc le produit des intégrales vaut $\frac14$. Comme $\frac13\neq\frac14$, l'égalité est fausse pour ce couple.

Remarque : l'égalité peut être vraie pour certains couples (par exemple si $g$ est constante, par linéarité), mais pas pour tous.

## Erreurs fréquentes
- Étendre la linéarité au produit.
- Répondre « faux » sans donner de contre-exemple calculé : un vrai/faux se justifie.
- Donner un contre-exemple où une des fonctions est constante : dans ce cas l'égalité est vraie.
