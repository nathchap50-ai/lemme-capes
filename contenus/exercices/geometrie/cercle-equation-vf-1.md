---
id: cercle-equation-vf-1
type: vrai-faux
titre: "Une équation du second degré en x et y"
notions: [cercle-equation]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [equation-toujours-cercle]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : en repère orthonormé, pour tous réels $\alpha$, $\beta$, $\gamma$, l'ensemble des points $M(x,y)$ tels que $x^2+y^2+\alpha x+\beta y+\gamma=0$ est un cercle.

## Indices
1. Mets l'équation sous forme canonique.
2. Le second membre peut-il être négatif ?

## Étape clé
$\left(x+\frac\alpha2\right)^2+\left(y+\frac\beta2\right)^2=\frac{\alpha^2+\beta^2}{4}-\gamma$.

## Corrigé
**Faux.** En complétant les carrés, l'équation s'écrit
$$
\left(x+\frac\alpha2\right)^2+\left(y+\frac\beta2\right)^2=k,\qquad k=\frac{\alpha^2+\beta^2}{4}-\gamma.
$$
Si $k<0$, l'ensemble est vide ; si $k=0$, c'est un point. Contre-exemple : $\alpha=\beta=0$, $\gamma=1$, l'équation $x^2+y^2+1=0$ n'a aucune solution. L'ensemble est un cercle si et seulement si $k>0$.

## Erreurs fréquentes
- Écrire « rayon $\sqrt k$ » sans étudier le signe de $k$.
- Proposer comme contre-exemple $x^2+y^2=0$ sans dire que c'est un point, donc pas un cercle de rayon strictement positif.
