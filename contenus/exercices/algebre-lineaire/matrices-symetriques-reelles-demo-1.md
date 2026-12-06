---
id: matrices-symetriques-reelles-demo-1
type: demonstration
titre: "Valeurs propres réelles et vecteurs propres orthogonaux"
notions: [matrices-symetriques-reelles]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [symetrique-complexe-diagonalisable]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $S\in\mathcal{S}_n(\mathbb{R})$.
1. Soit $\lambda\in\mathbb{C}$ et $X\in\mathbb{C}^n$ non nul tels que $SX=\lambda X$. Montre que $\lambda\in\mathbb{R}$.
2. Montre que deux vecteurs propres réels associés à des valeurs propres distinctes sont orthogonaux.

## Indices
1. Conjugue l'égalité $SX=\lambda X$ : $S$ est réelle.
2. Calcule $\overline{X}^{\top}SX$ de deux façons.
3. $\overline{X}^{\top}X=\sum|x_i|^2$.

## Étape clé
$\lambda\,\overline{X}^{\top}X=\overline{X}^{\top}SX=(S\overline{X})^{\top}X=\overline{\lambda}\,\overline{X}^{\top}X$.

## Corrigé
**1.** Comme $S$ est réelle, conjuguer $SX=\lambda X$ donne $S\overline{X}=\overline{\lambda}\,\overline{X}$. D'une part $\overline{X}^{\top}SX=\lambda\,\overline{X}^{\top}X$. D'autre part, comme $S^{\top}=S$ :
$$
\overline{X}^{\top}SX=\overline{X}^{\top}S^{\top}X=(S\overline{X})^{\top}X=\overline{\lambda}\,\overline{X}^{\top}X.
$$
Or $\overline{X}^{\top}X=\sum_{i=1}^{n}|x_i|^2>0$ car $X\neq 0$. Donc $\lambda=\overline{\lambda}$, c'est-à-dire $\lambda\in\mathbb{R}$.

**2.** Si $SX=\lambda X$ et $SY=\mu Y$ avec $X,Y\in\mathbb{R}^n$ et $\lambda\neq\mu$ :
$$
\lambda X^{\top}Y=(SX)^{\top}Y=X^{\top}S^{\top}Y=X^{\top}SY=\mu X^{\top}Y.
$$
Donc $(\lambda-\mu)X^{\top}Y=0$, et $X^{\top}Y=0$.

## Erreurs fréquentes
- Utiliser $X^{\top}X$ au lieu de $\overline{X}^{\top}X$ à la question 1 : pour $X=(1,i)$, $X^{\top}X=0$.
- Oublier où sert la symétrie : dans le passage $X^{\top}S^{\top}=X^{\top}S$.
