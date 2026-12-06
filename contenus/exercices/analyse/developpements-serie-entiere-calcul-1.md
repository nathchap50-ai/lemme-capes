---
id: developpements-serie-entiere-calcul-1
type: calcul
titre: "Développement d'une fraction rationnelle"
notions: [developpements-serie-entiere]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [rayon-ensemble-de-convergence]
reponse: 'a_n = \frac{1}{2^{n+1}} - \frac{1}{3^{n+1}}, \quad R = 2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x) = \dfrac{1}{x^2 - 5x + 6}$. Montre que $f$ est développable en série entière au voisinage de $0$, donne ses coefficients $a_n$ et le rayon de convergence $R$ du développement.

## Indices
1. Factorise le dénominateur et décompose $f$ en éléments simples.
2. Écris $\frac{1}{x - 2}$ sous la forme $-\frac12 \cdot \frac{1}{1 - x/2}$.
3. Le rayon d'une somme de deux séries entières de rayons différents est le plus petit des deux.

## Étape clé
Mettre chaque élément simple sous la forme $\frac{c}{1 - x/b}$ pour utiliser la série géométrique, en suivant les signes.

## Corrigé
$x^2 - 5x + 6 = (x-2)(x-3)$ et
$$
\frac{1}{(x-2)(x-3)} = \frac{1}{x-3} - \frac{1}{x-2},
$$
car $(x - 2) - (x - 3) = 1$.

- Pour $|x| < 3$ : $\dfrac{1}{x-3} = -\dfrac13 \cdot \dfrac{1}{1 - x/3} = -\displaystyle\sum_{n=0}^{+\infty} \frac{x^n}{3^{n+1}}$, série de rayon $3$.
- Pour $|x| < 2$ : $-\dfrac{1}{x-2} = \dfrac12 \cdot \dfrac{1}{1 - x/2} = \displaystyle\sum_{n=0}^{+\infty} \frac{x^n}{2^{n+1}}$, série de rayon $2$.

Pour $|x| < 2$, les deux développements sont valables et
$$
f(x) = \sum_{n=0}^{+\infty} \left( \frac{1}{2^{n+1}} - \frac{1}{3^{n+1}} \right) x^n.
$$
Les rayons $2$ et $3$ étant différents, le rayon de la somme est $\min(2,3) = 2$. Ainsi $a_n = \frac{1}{2^{n+1}} - \frac{1}{3^{n+1}}$ et $R = 2$.

Vérifications : $a_0 = \frac12 - \frac13 = \frac16 = f(0)$ ; $a_1 = \frac14 - \frac19 = \frac{5}{36}$ et $f'(x) = -\frac{2x - 5}{(x^2 - 5x + 6)^2}$ donne $f'(0) = \frac{5}{36}$.

## Erreurs fréquentes
- Se tromper de signe en écrivant $\frac{1}{x - 2} = \frac{1}{2} \cdot \frac{1}{1 - x/2}$.
- Annoncer $R = 3$, ou « $R = \,]-2, 2[$ » : le rayon est un nombre.
- Oublier de préciser l'ensemble des $x$ pour lesquels l'égalité est établie.
