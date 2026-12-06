---
id: statistique-position-vf-1
type: vrai-faux
titre: "La moyenne est-elle toujours entre les quartiles ?"
notions: [statistique-position]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [moyenne-et-valeurs-extremes]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour toute série statistique, la moyenne appartient à l'intervalle $[Q_1,Q_3]$ (quartiles au sens du lycée).

## Indices
1. La moyenne est sensible aux valeurs extrêmes, les quartiles non.
2. Cherche une petite série dont presque toutes les valeurs sont égales.

## Étape clé
Prendre une série où $Q_1=Q_3$ et où une seule valeur très grande déplace la moyenne.

## Corrigé
**Faux.** Considérons la série $0,0,0,0,100$ ($N=5$).

- $Q_1$ est la donnée de rang $\lceil\frac54\rceil=2$, soit $0$.
- $Q_3$ est la donnée de rang $\lceil\frac{15}{4}\rceil=4$, soit $0$.
- La moyenne vaut $\frac{100}{5}=20$.

Ainsi $[Q_1,Q_3]=\{0\}$ ne contient pas la moyenne. En revanche, la médiane appartient toujours à $[Q_1,Q_3]$.

## Erreurs fréquentes
- Confondre moyenne et médiane : c'est la médiane qui est toujours comprise entre les quartiles.
- Chercher un contre-exemple avec une série « équilibrée » : il faut une valeur extrême isolée.
