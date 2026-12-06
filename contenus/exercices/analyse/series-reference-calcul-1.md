---
id: series-reference-calcul-1
type: calcul
titre: "Somme de deux séries géométriques"
notions: [series-reference]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Justifie la convergence de la série $\sum_{n\geq1}\dfrac{2^n+(-1)^n}{5^n}$ et calcule sa somme.

## Indices
1. Sépare le terme général en deux termes géométriques.
2. Vérifie que chacune des deux séries converge avant d'utiliser la linéarité.
3. Attention à l'indice de départ : $\sum_{n=1}^{+\infty}q^n=\frac{q}{1-q}$.

## Étape clé
Justifier la convergence de chacune des deux séries géométriques avant d'additionner leurs sommes, et tenir compte du départ à $n=1$.

## Corrigé
Pour $n\geq1$, $\frac{2^n+(-1)^n}{5^n}=\left(\frac25\right)^n+\left(-\frac15\right)^n$.

Les séries géométriques $\sum\left(\frac25\right)^n$ et $\sum\left(-\frac15\right)^n$ convergent car $\left|\frac25\right|<1$ et $\left|-\frac15\right|<1$, et

$$
\sum_{n=1}^{+\infty}\left(\frac25\right)^n=\frac{2/5}{1-2/5}=\frac23,\qquad\sum_{n=1}^{+\infty}\left(-\frac15\right)^n=\frac{-1/5}{1+1/5}=-\frac16 .
$$

Par linéarité, la série proposée converge et

$$
\sum_{n=1}^{+\infty}\frac{2^n+(-1)^n}{5^n}=\frac23-\frac16=\frac12 .
$$

## Erreurs fréquentes
- Utiliser $\frac{1}{1-q}$ alors que la somme commence à $n=1$ : on trouverait $\frac53+\frac56=\frac52$, faux.
- Additionner les sommes sans avoir justifié la convergence de chaque série.
- Se tromper de signe : $1-\left(-\frac15\right)=\frac65$.
