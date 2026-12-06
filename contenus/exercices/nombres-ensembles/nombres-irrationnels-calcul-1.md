---
id: nombres-irrationnels-calcul-1
type: calcul
titre: "Racines rationnelles d'un polynôme de degré 3"
notions: [nombres-irrationnels]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P = 2X^3 + X^2 + X - 1$. Détermine toutes les racines rationnelles de $P$.

## Indices
1. Une racine rationnelle irréductible $\frac{s}{t}$ ($t \geq 1$) vérifie $s \mid -1$ et $t \mid 2$.
2. Les candidats sont $\pm 1$ et $\pm \frac{1}{2}$.
3. Après avoir trouvé une racine, factorise et étudie le second facteur.

## Étape clé
Réduire la recherche à une liste finie de candidats grâce au théorème sur les racines rationnelles.

## Corrigé
Si $\frac{s}{t}$ (irréductible, $t \geq 1$) est racine de $P$, alors $s$ divise le coefficient constant $-1$ et $t$ divise le coefficient dominant $2$. Les candidats sont $1$, $-1$, $\frac{1}{2}$, $-\frac{1}{2}$.

- $P(1) = 2 + 1 + 1 - 1 = 3$ ;
- $P(-1) = -2 + 1 - 1 - 1 = -3$ ;
- $P\left(\frac{1}{2}\right) = \frac{2}{8} + \frac{1}{4} + \frac{1}{2} - 1 = 0$ ;
- $P\left(-\frac{1}{2}\right) = -\frac{1}{4} + \frac{1}{4} - \frac{1}{2} - 1 = -\frac{3}{2}$.

La seule racine rationnelle est $\frac{1}{2}$. On a d'ailleurs $P = (2X - 1)(X^2 + X + 1)$, et $X^2 + X + 1$ a un discriminant $-3 < 0$ : pas d'autre racine réelle.

## Erreurs fréquentes
- Oublier les candidats négatifs ou fractionnaires.
- Appliquer le théorème à un polynôme à coefficients non entiers sans avoir chassé les dénominateurs.
