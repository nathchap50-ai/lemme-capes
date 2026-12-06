---
id: produit-scalaire-abstrait-vf-1
type: vrai-faux
titre: "Toute norme vient-elle d'un produit scalaire ?"
notions: [produit-scalaire-abstrait]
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
Vrai ou faux : toute norme sur $\mathbb{R}^2$ est la norme associée à un produit scalaire.

## Indices
1. Une norme associée à un produit scalaire vérifie l'identité du parallélogramme.
2. Teste la norme $\|x\|_\infty=\max(|x_1|,|x_2|)$ sur $x=(1,0)$ et $y=(0,1)$.

## Étape clé
$\|x+y\|_\infty^2+\|x-y\|_\infty^2=2$ alors que $2\|x\|_\infty^2+2\|y\|_\infty^2=4$.

## Corrigé
**Faux.** Si $\|\cdot\|$ est associée à un produit scalaire, alors pour tous $x,y$ :
$$
\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2,
$$
en développant les deux carrés. Pour la norme $\|\cdot\|_\infty$ avec $x=(1,0)$ et $y=(0,1)$ : $\|x+y\|_\infty=\|(1,1)\|_\infty=1$ et $\|x-y\|_\infty=\|(1,-1)\|_\infty=1$, donc le membre de gauche vaut $2$, celui de droite $4$. La norme $\|\cdot\|_\infty$ ne provient d'aucun produit scalaire.

Réciproquement (théorème de Jordan-von Neumann), une norme qui vérifie l'identité du parallélogramme provient d'un produit scalaire, donné par polarisation.

## Erreurs fréquentes
- Tenter de construire directement un produit scalaire au lieu de chercher une propriété qu'il imposerait.
- Choisir $x$ et $y$ colinéaires, pour lesquels l'identité peut être vérifiée.
