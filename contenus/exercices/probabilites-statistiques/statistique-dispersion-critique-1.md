---
id: statistique-dispersion-critique-1
type: critique
titre: "Un écart-type nul par erreur"
notions: [statistique-dispersion]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut mesurer la dispersion de la série $1,2,3,4,5$. Trouve la ligne fautive de son raisonnement, puis calcule correctement l'écart-type.

## Raisonnement
1. La moyenne de la série est $\bar x=\frac{1+2+3+4+5}{5}=3$.
2. Les écarts à la moyenne sont $-2,-1,0,1,2$.
3. Leur moyenne est $\frac{-2-1+0+1+2}{5}=0$.
4. L'écart moyen à la moyenne est nul, donc l'écart-type de la série vaut $0$.

## Indices
1. La moyenne des écarts signés est-elle nulle seulement pour cette série ?
2. Un écart-type nul signifierait que toutes les valeurs sont égales.

## Étape clé
Remarquer que $\sum(x_i-\bar x)=0$ pour **toute** série : les écarts positifs et négatifs se compensent, d'où l'usage des carrés.

## Corrigé
Les lignes 1 à 3 sont justes. **La ligne 4 est fausse** : la moyenne des écarts signés est toujours nulle, quelle que soit la série, et ne mesure donc pas la dispersion. L'écart-type se définit à partir des carrés des écarts :
$$
V=\frac{(-2)^2+(-1)^2+0^2+1^2+2^2}{5}=\frac{10}{5}=2,\qquad\sigma=\sqrt2\approx 1{,}41.
$$

## Erreurs fréquentes
- Placer l'erreur en ligne 3 : le calcul est juste, c'est la conclusion qui en est tirée qui est fausse.
- Oublier la racine carrée et annoncer un écart-type de $2$.
