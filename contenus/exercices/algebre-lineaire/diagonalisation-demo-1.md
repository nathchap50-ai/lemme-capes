---
id: diagonalisation-demo-1
type: demonstration
titre: "Diagonalisable avec une seule valeur propre"
notions: [diagonalisation]
geste: rediger-preuve
difficulte: 1
duree: 8
profils: []
confusions: [vp-distinctes-necessaire]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ un endomorphisme d'un espace $E$ de dimension finie $n\geq 1$, diagonalisable, n'ayant qu'une seule valeur propre $\lambda$. Montre que $f=\lambda\,\mathrm{id}_E$. En déduire qu'un endomorphisme nilpotent non nul n'est pas diagonalisable.

## Indices
1. Écris la matrice de $f$ dans une base de vecteurs propres.
2. Un endomorphisme nilpotent ($f^p=0$) : quelles valeurs propres peut-il avoir ?

## Étape clé
Dans une base de vecteurs propres, tous les coefficients diagonaux valent $\lambda$.

## Corrigé
Soit $\mathcal{B}$ une base de vecteurs propres de $f$. Chacun est associé à l'unique valeur propre $\lambda$, donc $\operatorname{Mat}_{\mathcal{B}}(f)=\lambda I_n$, et $f=\lambda\,\mathrm{id}_E$.

**Nilpotent.** Si $f^p=0$ et $f(x)=\mu x$ avec $x\neq 0$, alors $0=f^p(x)=\mu^px$, donc $\mu=0$. En dimension finie $n\geq 1$, $f$ n'est pas injective ($\det f^p=(\det f)^p=0$), donc $0$ est valeur propre, et c'est la seule. Si $f$ était diagonalisable, on aurait $f=0\cdot\mathrm{id}_E=0$. Un nilpotent non nul n'est donc pas diagonalisable ; c'est le cas de $\begin{pmatrix}0&1\\0&0\end{pmatrix}$.

## Erreurs fréquentes
- Oublier de justifier que $0$ est bien valeur propre d'un nilpotent.
