---
id: matrices-symetriques-reelles-contre-exemple-1
type: contre-exemple
titre: "Les hypothèses du théorème spectral"
notions: [matrices-symetriques-reelles]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [symetrique-complexe-diagonalisable, diagonalisable-donc-symetrique]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Trouve une matrice symétrique de $\mathcal{M}_2(\mathbb{C})$ qui n'est pas diagonalisable.
2. Trouve une matrice de $\mathcal{M}_2(\mathbb{R})$ diagonalisable qui n'est pas diagonalisable dans une base orthonormée.

## Indices
1. Cherche $S=\begin{pmatrix}a&i\\i&b\end{pmatrix}$ avec une seule valeur propre, sans être scalaire.
2. Une matrice triangulaire à coefficients diagonaux distincts est diagonalisable.

## Étape clé
Une matrice dont la seule valeur propre est $\lambda$ n'est diagonalisable que si elle vaut $\lambda I_n$.

## Corrigé
**1.** $S=\begin{pmatrix}2&i\\i&0\end{pmatrix}$ : $\operatorname{tr}S=2$, $\det S=0-i^2=1$, donc $\chi_S=X^2-2X+1=(X-1)^2$. Si $S$ était diagonalisable, elle serait semblable à $I_2$, donc égale à $I_2$ : ce n'est pas le cas.

**2.** $A=\begin{pmatrix}1&3\\0&-1\end{pmatrix}$ a deux valeurs propres distinctes $1$ et $-1$, donc est diagonalisable. Ses sous-espaces propres sont $\operatorname{Vect}(1,0)$ et $\operatorname{Vect}(3,-2)$, non orthogonaux ($(1,0)\cdot(3,-2)=3$). Aucune base orthonormée de vecteurs propres n'existe ; c'est cohérent avec la réciproque du théorème spectral, puisque $A$ n'est pas symétrique.

## Erreurs fréquentes
- Croire que la symétrie suffit, quel que soit le corps : la preuve que les valeurs propres sont réelles utilise $\overline{X}^{\top}X>0$, ce qui n'a pas d'analogue pour une matrice complexe symétrique.
