---
id: noyau-image-vf-1
type: vrai-faux
titre: "Noyau et image toujours supplémentaires ?"
notions: [noyau-image]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [noyau-image-supplementaires]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout endomorphisme $f$ de $\mathbb{R}^2$, on a $\mathbb{R}^2=\operatorname{Ker} f\oplus\operatorname{Im} f$.

## Indices
1. Cherche un endomorphisme non nul tel que $f\circ f=0$.
2. Essaie $f(x,y)=(y,0)$.

## Étape clé
Les dimensions de $\operatorname{Ker} f$ et $\operatorname{Im} f$ peuvent s'additionner correctement sans que leur intersection soit nulle.

## Corrigé
**Faux.** Soit $f(x,y)=(y,0)$. Alors $\operatorname{Ker} f=\{(x,0)\}=\operatorname{Vect}\big((1,0)\big)$ et $\operatorname{Im} f=\{(y,0)\}=\operatorname{Vect}\big((1,0)\big)$ : noyau et image sont égaux, leur somme est une droite et non $\mathbb{R}^2$.

On a bien $\dim\operatorname{Ker} f+\dim\operatorname{Im} f=2$, mais $\operatorname{Ker} f\cap\operatorname{Im} f\neq\{0\}$. L'égalité $E=\operatorname{Ker} f\oplus\operatorname{Im} f$ est vraie par exemple pour les projections (vues plus loin).

## Erreurs fréquentes
- Déduire une somme directe de la seule égalité des dimensions.
