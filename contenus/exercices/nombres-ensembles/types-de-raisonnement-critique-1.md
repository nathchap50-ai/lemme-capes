---
id: types-de-raisonnement-critique-1
type: critique
titre: "Une équation fonctionnelle et un cas oublié"
notions: [types-de-raisonnement]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [cas-oublie, synthese-oubliee]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche toutes les fonctions $f : \mathbb{R} \to \mathbb{R}$ telles que, pour tous réels $x$ et $y$,
$$
f(x)\,f(y) - f(xy) = x + y .
$$
Trouve la ligne fautive du raisonnement suivant, puis rédige une résolution complète en nommant les types de raisonnement utilisés.

## Raisonnement
1. Soit $f$ une solution. Avec $x = y = 0$, on obtient $f(0)^2 - f(0) = 0$.
2. Donc $f(0) = 1$.
3. Avec $y = 0$ : pour tout réel $x$, $f(x) f(0) - f(0) = x$, soit $f(x) - 1 = x$, donc $f(x) = x + 1$.
4. Réciproquement, pour $f(x) = x + 1$ : $(x + 1)(y + 1) - (xy + 1) = x + y$.
5. L'unique solution est donc $x \mapsto x + 1$.

## Indices
1. Résous complètement l'équation $a^2 - a = 0$.
2. Que donne la ligne 3 si $f(0) = 0$ ?
3. Quelles lignes forment l'analyse ? la synthèse ?

## Étape clé
$f(0)^2 = f(0)$ donne deux cas, $f(0) = 0$ ou $f(0) = 1$ ; le premier s'élimine par l'absurde.

## Corrigé
**La ligne 2 est fausse** : $f(0)^2 - f(0) = 0$ donne $f(0) = 0$ **ou** $f(0) = 1$. La conclusion finale est juste, mais la preuve est incomplète : un cas a été oublié.

**Résolution complète.**

*Analyse.* Soit $f$ une solution. Avec $x = y = 0$, $f(0)\big(f(0) - 1\big) = 0$, d'où deux cas (disjonction de cas).
- Si $f(0) = 0$, l'équation avec $y = 0$ donne $0 = x$ pour tout réel $x$ ; avec $x = 1$, c'est absurde. Ce cas est impossible.
- Si $f(0) = 1$, l'équation avec $y = 0$ donne $f(x) - 1 = x$ pour tout $x$, donc $f(x) = x + 1$.

Une solution, si elle existe, est donc $x \mapsto x + 1$ : unicité.

*Synthèse.* Pour $f(x) = x + 1$ et tous réels $x, y$ : $(x + 1)(y + 1) - (xy + 1) = x + y$. La fonction convient : existence.

Conclusion : l'unique solution est $x \mapsto x + 1$. On a utilisé une analyse-synthèse, une disjonction de cas et un raisonnement par l'absurde.

## Erreurs fréquentes
- Accuser la ligne 5 : la conclusion est juste, c'est la justification qui manque.
- S'arrêter à la ligne 3 sans synthèse : on n'aurait alors prouvé que l'unicité.
- Ne pas dire pourquoi le cas $f(0) = 0$ est impossible : il faut produire une valeur de $x$ qui contredit l'égalité.
