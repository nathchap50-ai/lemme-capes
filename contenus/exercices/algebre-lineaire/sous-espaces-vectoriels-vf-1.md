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
**Faux.** L'ensemble contient bien la matrice nulle et il est stable par multiplication par un scalaire (pour $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $\lambda A$ donne $(\lambda a)(\lambda d)-(\lambda b)(\lambda c)=\lambda^2(ad-bc)$, nul si $ad-bc=0$). Mais il n'est pas stable par addition :
$$
\begin{pmatrix}1&0\\0&0\end{pmatrix}+\begin{pmatrix}0&0\\0&1\end{pmatrix}=I_2,
$$
les deux matrices de gauche vérifient $ad-bc=0$ et $I_2$ est inversible.

## Erreurs fréquentes
- S'arrêter après avoir vérifié la présence de $0$ et la stabilité par multiplication par un scalaire.
- Croire que $A\mapsto ad-bc$ est additive : elle vaut $0$ pour chacune des deux matrices ci-dessus et $1$ pour leur somme $I_2$.
