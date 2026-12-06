---
id: statistique-position-demo-1
type: demonstration
titre: "La moyenne minimise la somme des carrés des écarts"
notions: [statistique-position]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit une série statistique de valeurs $x_1,\dots,x_p$ d'effectifs $n_1,\dots,n_p$, d'effectif total $N$ et de moyenne $\bar x$.

1. Démontre que $\sum_{i=1}^pn_i(x_i-\bar x)=0$.
2. Pour $t\in\mathbb{R}$, on pose $f(t)=\sum_{i=1}^pn_i(x_i-t)^2$. Démontre que $f$ atteint son minimum en un unique point, égal à $\bar x$.

## Indices
1. Développe la somme et utilise $\sum n_ix_i=N\bar x$.
2. Écris $x_i-t=(x_i-\bar x)+(\bar x-t)$ et développe le carré.

## Étape clé
La décomposition $f(t)=f(\bar x)+N(t-\bar x)^2$, où le double produit disparaît grâce à la question 1.

## Corrigé
1. Par linéarité de la somme,
$$
\sum_{i=1}^pn_i(x_i-\bar x)=\sum_{i=1}^pn_ix_i-\bar x\sum_{i=1}^pn_i=N\bar x-N\bar x=0.
$$

2. Pour tout réel $t$, en écrivant $x_i-t=(x_i-\bar x)+(\bar x-t)$ :
$$
f(t)=\sum_{i=1}^pn_i(x_i-\bar x)^2+2(\bar x-t)\sum_{i=1}^pn_i(x_i-\bar x)+(\bar x-t)^2\sum_{i=1}^pn_i.
$$
Le terme du milieu est nul d'après la question 1, donc
$$
f(t)=f(\bar x)+N(t-\bar x)^2.
$$
Comme $N>0$, on a $f(t)\geq f(\bar x)$ pour tout $t$, avec égalité si et seulement si $t=\bar x$. Le minimum de $f$ est atteint en $\bar x$ et seulement en ce point ; il vaut $f(\bar x)=NV$, où $V$ est la variance de la série.

## Erreurs fréquentes
- Dériver $f$ et conclure dès que $f'(\bar x)=0$, sans justifier qu'il s'agit d'un minimum (ici $f$ est un trinôme de coefficient dominant $N>0$, ce qui suffit, mais il faut le dire).
- Confondre avec la médiane, qui minimise $\sum n_i|x_i-t|$ et non la somme des carrés.
