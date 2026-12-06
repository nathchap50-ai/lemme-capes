---
id: inegalites-integrales-valeur-moyenne-ce-1
type: contre-exemple
titre: "Valeur moyenne : deux idées fausses"
notions: [inegalites-integrales-valeur-moyenne]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [valeur-moyenne-moyenne-des-extremites]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Donne une fonction $f$ continue sur $[0,1]$ dont la valeur moyenne sur $[0,1]$ est différente de $\frac{f(0)+f(1)}2$.
2. Donne une fonction $g$ continue par morceaux sur $[0,2]$ qui ne prend jamais sa valeur moyenne sur $[0,2]$. Quelle hypothèse de l'égalité de la moyenne manque ?

## Indices
1. Pour une fonction affine, les deux quantités coïncident : prends une fonction qui ne l'est pas.
2. Pour la question 2, une fonction qui ne prend que deux valeurs ne peut pas atteindre une valeur intermédiaire.
3. Une fonction en escalier à deux marches de même longueur a pour valeur moyenne la moyenne des deux hauteurs.

## Étape clé
Calculer exactement la valeur moyenne et vérifier toutes les propriétés de l'objet proposé.

## Corrigé
**1.** Soit $f:x\mapsto x^2$, continue sur $[0,1]$. Sa valeur moyenne est $\frac1{1-0}\int_0^1x^2\,\mathrm{d}x=\frac13$, alors que $\frac{f(0)+f(1)}2=\frac12$.

**2.** Soit $g$ définie sur $[0,2]$ par $g(x)=0$ si $x\in[0,1[$ et $g(x)=1$ si $x\in[1,2]$. Elle est continue par morceaux (subdivision $(0,1,2)$, constante sur chaque intervalle ouvert). Sa valeur moyenne est

$$
\frac1{2}\left(\int_0^1 0\,\mathrm{d}x+\int_1^2 1\,\mathrm{d}x\right)=\frac12 ,
$$

alors que $g$ ne prend que les valeurs $0$ et $1$. L'hypothèse manquante est la **continuité** : la preuve de l'égalité de la moyenne utilise le théorème des valeurs intermédiaires, qui ne s'applique pas à $g$ (discontinue en $1$).

## Erreurs fréquentes
- Proposer une fonction affine pour la question 1 : l'égalité est alors vraie.
- Pour la question 2, proposer une fonction continue : elle atteint toujours sa valeur moyenne.
- Oublier de diviser par la longueur $2$ de l'intervalle.
