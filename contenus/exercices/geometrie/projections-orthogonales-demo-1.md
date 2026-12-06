---
id: projections-orthogonales-demo-1
type: demonstration
titre: "La projection orthogonale réalise la distance"
notions: [projections-orthogonales]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un espace préhilbertien réel, $F$ un sous-espace de dimension finie et $p_F$ la projection orthogonale sur $F$. Démontre que, pour tout $x\in E$ et tout $y\in F$,
$$
\|x-y\|^2=\|x-p_F(x)\|^2+\|p_F(x)-y\|^2,
$$
et en déduire que $p_F(x)$ est l'unique élément de $F$ le plus proche de $x$.

## Indices
1. Écris $x-y=\big(x-p_F(x)\big)+\big(p_F(x)-y\big)$.
2. À quels sous-espaces appartiennent ces deux vecteurs ?

## Étape clé
$x-p_F(x)\in F^\perp$ et $p_F(x)-y\in F$, puis le théorème de Pythagore.

## Corrigé
Par définition de la projection orthogonale, $x-p_F(x)\in F^\perp$. Comme $p_F(x)$ et $y$ sont dans $F$, $p_F(x)-y\in F$. Ces deux vecteurs sont donc orthogonaux, et le théorème de Pythagore donne
$$
\|x-y\|^2=\|x-p_F(x)\|^2+\|p_F(x)-y\|^2.
$$
Ainsi $\|x-y\|\geq\|x-p_F(x)\|$ pour tout $y\in F$, avec égalité si et seulement si $\|p_F(x)-y\|=0$, c'est-à-dire $y=p_F(x)$. Le point $p_F(x)$ est l'unique point de $F$ à distance minimale de $x$, et $d(x,F)=\|x-p_F(x)\|$.

## Erreurs fréquentes
- Affirmer que $x-p_F(x)$ est orthogonal à $p_F(x)-y$ sans dire pourquoi.
- Oublier l'unicité, qui vient du cas d'égalité.
