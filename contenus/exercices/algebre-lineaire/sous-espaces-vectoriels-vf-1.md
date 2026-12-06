---
id: sous-espaces-vectoriels-vf-1
type: vrai-faux
titre: "Les matrices non inversibles"
notions: [sous-espaces-vectoriels]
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
Vrai ou faux : l'ensemble des matrices **non inversibles** de $\mathcal{M}_2(\mathbb{R})$ est un sous-espace vectoriel de $\mathcal{M}_2(\mathbb{R})$.

## Indices
1. La matrice nulle est-elle dans l'ensemble ? L'ensemble est-il stable par multiplication par un scalaire ?
2. Cherche deux matrices diagonales non inversibles dont la somme est inversible.

## Étape clé
Les deux premières conditions sont remplies ; c'est la stabilité par addition qui échoue.

## Corrigé
**Faux.** L'ensemble contient bien la matrice nulle et il est stable par multiplication par un scalaire ($\det(\lambda A)=\lambda^2\det A=0$ si $\det A=0$). Mais il n'est pas stable par addition :
$$
\begin{pmatrix}1&0\\0&0\end{pmatrix}+\begin{pmatrix}0&0\\0&1\end{pmatrix}=I_2,
$$
les deux matrices de gauche sont de déterminant nul et $I_2$ est inversible.

## Erreurs fréquentes
- S'arrêter après avoir vérifié la présence de $0$ et la stabilité par multiplication par un scalaire.
- Croire que $\det$ est additif : $\det(A+B)\neq\det A+\det B$ en général.
