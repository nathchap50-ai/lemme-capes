---
id: espaces-probabilises-generaux-calcul-1
type: calcul
titre: "Premier six à un rang pair"
notions: [espaces-probabilises-generaux, loi-geometrique]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
reponse: '\frac{5}{11}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance indéfiniment un dé équilibré, les lancers étant mutuellement indépendants. Pour $k\in\mathbb{N}^*$, on note $T_k$ l'événement « le premier $6$ apparaît au lancer $k$ ». Calcule la probabilité que le premier $6$ apparaisse à un rang pair.

## Indices
1. $P(T_k)=\left(\frac56\right)^{k-1}\frac16$ : les $k-1$ premiers lancers ne donnent pas $6$, le $k$-ième le donne.
2. L'événement cherché est la réunion des $T_{2j}$, $j\geq 1$. Ces événements sont-ils incompatibles ?
3. Somme une série géométrique de raison $\left(\frac56\right)^2$.

## Étape clé
Justifier le passage à une somme infinie par la $\sigma$-additivité, puis sommer la série géométrique.

## Corrigé
Les événements $T_k$ sont deux à deux incompatibles (le premier $6$ n'apparaît qu'à un seul rang). Par indépendance des lancers, $P(T_k)=\left(\frac56\right)^{k-1}\frac16$. L'événement « le premier $6$ apparaît à un rang pair » est $\bigcup_{j\geq 1}T_{2j}$, donc par $\sigma$-additivité
$$
P\Big(\bigcup_{j\geq 1}T_{2j}\Big)=\sum_{j=1}^{+\infty}\left(\frac56\right)^{2j-1}\frac16=\frac{5}{36}\sum_{j=1}^{+\infty}\left(\frac{25}{36}\right)^{j-1}=\frac{5}{36}\cdot\frac{1}{1-\frac{25}{36}}=\frac{5}{36}\cdot\frac{36}{11}=\frac{5}{11}.
$$
La série converge car $0<\frac{25}{36}<1$.

Contrôle : la probabilité que le premier $6$ apparaisse à un rang impair vaut $\frac{1}{6}\cdot\frac{36}{11}=\frac{6}{11}$, et $\frac{5}{11}+\frac{6}{11}=1$, ce qui confirme qu'un $6$ finit presque sûrement par sortir.

## Erreurs fréquentes
- Répondre $\frac12$ par symétrie : le rang $1$, impair, est favorisé.
- Mal compter les exposants : pour $k=2j$, il y a $2j-1$ échecs avant le succès.
