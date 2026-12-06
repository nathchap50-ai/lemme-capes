---
id: determinant-endomorphisme-demo-1
type: demonstration
titre: "Image d'une famille et multiplicativité"
notions: [determinant-endomorphisme]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ de dimension $n\geq 1$, $\mathcal{B}=(e_1,\dots,e_n)$ une base et $f\in\mathcal{L}(E)$. On admet que $\det_{\mathcal{B}}$ est l'unique forme $n$-linéaire alternée sur $E$ valant $1$ en $\mathcal{B}$, et que toute forme $n$-linéaire alternée en est un multiple.
1. Montre que pour tous $x_1,\dots,x_n\in E$ : $\det_{\mathcal{B}}\big(f(x_1),\dots,f(x_n)\big)=\det f\cdot\det_{\mathcal{B}}(x_1,\dots,x_n)$.
2. En déduire que $\det(g\circ f)=\det g\,\det f$ pour $f,g\in\mathcal{L}(E)$.

## Indices
1. Étudie $\Phi:(x_1,\dots,x_n)\mapsto\det_{\mathcal{B}}\big(f(x_1),\dots,f(x_n)\big)$.
2. $\Phi$ est un multiple $c\det_{\mathcal{B}}$ : calcule $c$ en évaluant en $\mathcal{B}$.
3. Pour la question 2, applique la question 1 à $g\circ f$, puis à $g$ et à $f$ successivement, avec $x_i=e_i$.

## Étape clé
Reconnaître que $\Phi$ est $n$-linéaire alternée, puis identifier la constante $c=\Phi(e_1,\dots,e_n)=\det\operatorname{Mat}_{\mathcal{B}}(f)$.

## Corrigé
**1.** $\Phi$ est $n$-linéaire, car $f$ est linéaire et $\det_{\mathcal{B}}$ est $n$-linéaire. Elle est alternée : si $x_i=x_j$ avec $i\neq j$, alors $f(x_i)=f(x_j)$ et $\Phi(x_1,\dots,x_n)=0$. Il existe donc $c\in\mathbb{K}$ tel que $\Phi=c\det_{\mathcal{B}}$. En évaluant en $\mathcal{B}$ : $c=\det_{\mathcal{B}}\big(f(e_1),\dots,f(e_n)\big)$, déterminant de la matrice dont les colonnes sont les coordonnées des $f(e_j)$, c'est-à-dire $\det\operatorname{Mat}_{\mathcal{B}}(f)=\det f$.

**2.** Avec $x_i=e_i$ :
$$
\det(g\circ f)=\det_{\mathcal{B}}\big(g(f(e_1)),\dots,g(f(e_n))\big)=\det g\cdot\det_{\mathcal{B}}\big(f(e_1),\dots,f(e_n)\big)=\det g\cdot\det f,
$$
la deuxième égalité étant la question 1 appliquée à $g$ et aux vecteurs $f(e_1),\dots,f(e_n)$.

## Erreurs fréquentes
- Oublier de vérifier le caractère alterné de $\Phi$.
- Identifier $c$ sans évaluer en une base où $\det_{\mathcal{B}}$ vaut $1$.
