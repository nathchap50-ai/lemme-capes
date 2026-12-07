---
id: statistique-position-calcul-1
type: calcul
titre: "Moyenne pondérée, puis médiane et somme des distances"
notions: [statistique-position]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [moyenne-des-moyennes]
reponse: '13{,}6\text{ ; }t=5\text{ et }t=\frac{58}{7}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève a obtenu $10$ à un devoir de coefficient $2$ et $14$ à un devoir de coefficient $3$. Il reste un examen de coefficient $5$. Quelle note $x$ doit-il y obtenir pour que sa moyenne pondérée soit exactement $13$ ?

Sept maisons sont situées le long d'une route rectiligne, aux abscisses $2$, $3$, $3$, $5$, $7$, $8$ et $30$ (en centaines de mètres). On veut placer une boîte aux lettres en un point d'abscisse $t$.
1. Démontre que, pour des données rangées $y_1\leq\dots\leq y_{2m+1}$, la fonction $g(t)=\sum_{k=1}^{2m+1}|y_k-t|$ atteint son minimum en la médiane $y_{m+1}$, et seulement en ce point.
2. Où placer la boîte pour minimiser la somme des distances aux maisons ? pour minimiser la somme des carrés des distances ?

## Indices
1. La moyenne pondérée est la somme des notes multipliées par leurs coefficients, divisée par la somme des coefficients.
2. La somme des coefficients vaut $10$.
3. Pour la médiane, regroupe les termes deux par deux : $|y_k-t|+|y_{2m+2-k}-t|\geq y_{2m+2-k}-y_k$, avec égalité si et seulement si $t\in[y_k,y_{2m+2-k}]$.

## Étape clé
Écrire l'équation $\frac{2\times 10+3\times 14+5x}{2+3+5}=13$.

## Corrigé
La moyenne pondérée vaut
$$
\frac{2\times 10+3\times 14+5x}{10}=\frac{62+5x}{10}.
$$
Elle est égale à $13$ si et seulement si $62+5x=130$, c'est-à-dire $5x=68$, soit $x=\frac{68}{5}=13{,}6$.

Vérification : $\frac{20+42+68}{10}=\frac{130}{10}=13$.

**Médiane et somme des distances.** Pour $1\leq k\leq m$, par l'inégalité triangulaire, $|y_k-t|+|y_{2m+2-k}-t|\geq y_{2m+2-k}-y_k$, avec égalité si et seulement si $t\in[y_k,y_{2m+2-k}]$. En sommant ces $m$ inégalités et en ajoutant $|y_{m+1}-t|\geq 0$ :
$$
g(t)\geq\sum_{k=1}^{m}\big(y_{2m+2-k}-y_k\big)=g(y_{m+1}),
$$
car pour $t=y_{m+1}$, qui appartient à tous les intervalles $[y_k,y_{2m+2-k}]$, toutes les inégalités sont des égalités. L'égalité $g(t)=g(y_{m+1})$ impose $|y_{m+1}-t|=0$ : le minimum est atteint en $y_{m+1}$ seulement.

**Application.** $N=7$, $m=3$ : la médiane vaut $y_4=5$, et la somme des distances y vaut $3+2+2+0+2+3+25=37$ (centaines de mètres). Pour la somme des carrés, c'est la moyenne qui minimise (fiche, propriété 2) : $t=\bar x=\frac{58}{7}\approx 8{,}3$. La maison isolée en $30$ attire la boîte dans le second cas, pas dans le premier : c'est la robustesse de la médiane.

## Erreurs fréquentes
- Résoudre $\frac{10+14+x}{3}=13$, ce qui donne $x=15$ : c'est oublier les coefficients.
- Diviser par $3$ (le nombre de notes) au lieu de $10$ (la somme des coefficients).
