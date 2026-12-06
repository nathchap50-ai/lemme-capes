---
id: bases-orthonormees-calcul-1
type: calcul
titre: "Coordonnées dans une base orthonormée"
notions: [bases-orthonormees]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [coordonnees-base-non-orthonormee]
reponse: '(2\sqrt{2}\,;\,\sqrt{2}\,;\,2)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^3$ usuel, on pose $e_1=\frac{1}{\sqrt2}(1,1,0)$, $e_2=\frac{1}{\sqrt2}(1,-1,0)$ et $e_3=(0,0,1)$. Vérifie que $(e_1,e_2,e_3)$ est une base orthonormée, puis donne les coordonnées de $x=(3,1,2)$ dans cette base.

## Indices
1. Vérifie normes et produits scalaires deux à deux.
2. En base orthonormée, la $i$-ème coordonnée de $x$ est $\langle x,e_i\rangle$.

## Étape clé
$x=\langle x,e_1\rangle e_1+\langle x,e_2\rangle e_2+\langle x,e_3\rangle e_3$.

## Corrigé
$\|e_1\|^2=\frac{1+1}{2}=1$, $\|e_2\|^2=1$, $\|e_3\|^2=1$ ; $\langle e_1,e_2\rangle=\frac{1-1}{2}=0$, $\langle e_1,e_3\rangle=\langle e_2,e_3\rangle=0$. C'est une famille orthonormée de $3$ vecteurs (donc libre) en dimension $3$ : une base orthonormée.

$\langle x,e_1\rangle=\frac{3+1}{\sqrt2}=2\sqrt2$, $\langle x,e_2\rangle=\frac{3-1}{\sqrt2}=\sqrt2$, $\langle x,e_3\rangle=2$. Les coordonnées sont $(2\sqrt2,\sqrt2,2)$.

Vérification : $\|x\|^2=9+1+4=14=8+2+4$.

## Erreurs fréquentes
- Résoudre un système linéaire, ce qui est juste mais inutilement long en base orthonormée.
- Oublier le facteur $\frac{1}{\sqrt2}$ dans $\langle x,e_1\rangle$.
