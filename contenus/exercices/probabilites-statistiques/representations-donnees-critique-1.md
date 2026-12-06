---
id: representations-donnees-critique-1
type: critique
titre: "Un histogramme tracé avec les effectifs"
notions: [representations-donnees]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [histogramme-hauteur-effectif]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On reprend les temps de trajet de $100$ salariés : $40$ dans $[0;20[$, $30$ dans $[20;30[$ et $30$ dans $[30;60]$ (en minutes). Un élève trace l'histogramme et commente. Trouve la ligne fautive, puis corrige la conclusion.

## Raisonnement
1. Les classes sont $[0;20[$, $[20;30[$ et $[30;60]$, d'effectifs $40$, $30$ et $30$.
2. Je trace sur chaque classe un rectangle de hauteur égale à son effectif : $40$, $30$ et $30$.
3. Le rectangle de $[30;60]$ a une aire $30\times 30=900$, plus grande que celle de $[0;20[$, qui vaut $40\times 20=800$.
4. La classe $[30;60]$ est donc celle qui contient le plus de salariés.

## Indices
1. Dans un histogramme, quelle grandeur doit être proportionnelle à l'effectif ?
2. Les classes ont-elles toutes la même amplitude ?

## Étape clé
Pour des classes d'amplitudes différentes, la hauteur doit être la densité d'effectif, pour que l'aire soit proportionnelle à l'effectif.

## Corrigé
**La ligne 2 est fausse** : avec des classes d'amplitudes $20$, $10$ et $30$, prendre l'effectif pour hauteur rend les aires proportionnelles à effectif $\times$ amplitude, ce qui n'a pas de sens. Les lignes 3 et 4 en héritent : la conclusion est fausse, puisque $[0;20[$ contient $40$ salariés contre $30$.

Tracé correct : hauteurs égales aux densités $\frac{40}{20}=2$, $\frac{30}{10}=3$ et $\frac{30}{30}=1$. Les aires valent alors $40$, $30$ et $30$. Le rectangle le plus haut est celui de $[20;30[$ : c'est la classe où les données sont les plus **concentrées**, même si $[0;20[$ en contient davantage.

## Erreurs fréquentes
- Accuser la ligne 4 seule : elle découle logiquement des lignes précédentes, l'erreur est en amont.
- Confondre la classe la plus dense (rectangle le plus haut) et la classe de plus grand effectif (rectangle de plus grande aire).
