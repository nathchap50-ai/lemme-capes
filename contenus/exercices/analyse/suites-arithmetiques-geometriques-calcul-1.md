---
id: suites-arithmetiques-geometriques-calcul-1
type: calcul
titre: "La somme des k q^k"
notions: [suites-arithmetiques-geometriques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [somme-geometrique-mal-appliquee]
reponse: 'S_n = \frac{q - (n+1)q^{n+1} + n\,q^{n+2}}{(1-q)^2} \text{ et } \sum_{k=1}^{n} k\,2^k = (n-1)\,2^{n+1} + 2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $q$ un réel et $n \in \mathbb{N}$. On pose $S_n = \displaystyle\sum_{k=0}^{n} k\,q^k$.

1. Calcule $S_n$ lorsque $q = 1$.
2. On suppose $q \neq 1$. En calculant $S_n - q\,S_n$, donne une expression de $S_n$ sans signe somme.
3. En déduire $\displaystyle\sum_{k=1}^{n} k\,2^k$, et vérifie le résultat pour $n = 1$ et $n = 2$.

## Indices
1. Pour $q = 1$, c'est la somme des premiers entiers.
2. Écris $q\,S_n = \sum_{k=1}^{n+1} (k-1)\,q^k$ en décalant l'indice.
3. Dans la différence, les coefficients $k - (k-1)$ valent $1$ : il reste une somme géométrique qui commence à $k = 1$, et un terme isolé.

## Étape clé
Le décalage d'indice : $q\,S_n = \sum_{k=0}^{n} k\,q^{k+1} = \sum_{k=1}^{n+1} (k-1)\,q^k$, puis le décompte exact des termes qui restent.

## Corrigé
**1.** Si $q = 1$, $S_n = \sum_{k=0}^{n} k = \dfrac{n(n+1)}{2}$.

**2.** Avec $j = k+1$ :
$$
q\,S_n = \sum_{k=0}^{n} k\,q^{k+1} = \sum_{j=1}^{n+1} (j-1)\,q^{j}.
$$
Le terme d'indice $0$ de $S_n$ est nul, donc
$$
S_n - q\,S_n = \sum_{k=1}^{n} \big(k - (k-1)\big) q^k - n\,q^{n+1} = \sum_{k=1}^{n} q^k - n\,q^{n+1} = q\,\frac{1 - q^{n}}{1-q} - n\,q^{n+1},
$$
la somme géométrique comptant $n$ termes et $q \neq 1$. En divisant par $1 - q \neq 0$ :
$$
S_n = \frac{q(1-q^n) - n\,q^{n+1}(1-q)}{(1-q)^2} = \frac{q - (n+1)\,q^{n+1} + n\,q^{n+2}}{(1-q)^2}.
$$

**3.** Pour $q = 2$, $(1-q)^2 = 1$ et
$$
\sum_{k=1}^{n} k\,2^k = S_n = 2 - (n+1)\,2^{n+1} + n\,2^{n+2} = 2 + 2^{n+1}\big(2n - (n+1)\big) = (n-1)\,2^{n+1} + 2.
$$
Vérification : pour $n = 1$, $1 \times 2 = 2$ et $(1-1)\,2^2 + 2 = 2$ ; pour $n = 2$, $2 + 2 \times 4 = 10$ et $1 \times 2^3 + 2 = 10$.

*Autre méthode.* Pour $q \neq 1$, $S_n = q\,f'(q)$ où $f(x) = \sum_{k=0}^{n} x^k = \dfrac{1 - x^{n+1}}{1-x}$ ; dériver ce quotient redonne le même résultat.

## Erreurs fréquentes
- Se tromper dans le décalage d'indice et obtenir $n\,q^{n}$ au lieu de $n\,q^{n+1}$.
- Compter $n+1$ termes dans $\sum_{k=1}^{n} q^k$ : il y en a $n$, et la somme vaut $q\,\frac{1-q^n}{1-q}$.
- Oublier le cas $q = 1$, où l'on ne peut pas diviser par $1 - q$.
- Ne pas contrôler la formule sur une petite valeur de $n$ : c'est le moyen le plus sûr de repérer une erreur d'exposant.
