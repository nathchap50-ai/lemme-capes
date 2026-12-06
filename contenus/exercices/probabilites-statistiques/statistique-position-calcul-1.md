---
id: statistique-position-calcul-1
type: calcul
titre: "La note manquante d'une moyenne pondérée"
notions: [statistique-position]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [moyenne-des-moyennes]
reponse: '13{,}6'
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève a obtenu $10$ à un devoir de coefficient $2$ et $14$ à un devoir de coefficient $3$. Il reste un examen de coefficient $5$. Quelle note $x$ doit-il y obtenir pour que sa moyenne pondérée soit exactement $13$ ?

## Indices
1. La moyenne pondérée est la somme des notes multipliées par leurs coefficients, divisée par la somme des coefficients.
2. La somme des coefficients vaut $10$.

## Étape clé
Écrire l'équation $\frac{2\times 10+3\times 14+5x}{2+3+5}=13$.

## Corrigé
La moyenne pondérée vaut
$$
\frac{2\times 10+3\times 14+5x}{10}=\frac{62+5x}{10}.
$$
Elle est égale à $13$ si et seulement si $62+5x=130$, c'est-à-dire $5x=68$, soit $x=\frac{68}{5}=13{,}6$.

Vérification : $\frac{20+42+68}{10}=\frac{130}{10}=13$.

## Erreurs fréquentes
- Résoudre $\frac{10+14+x}{3}=13$, ce qui donne $x=15$ : c'est oublier les coefficients.
- Diviser par $3$ (le nombre de notes) au lieu de $10$ (la somme des coefficients).
