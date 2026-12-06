---
id: echantillonnage-calcul-1
type: calcul
titre: "Taille d'échantillon pour un intervalle donné"
notions: [echantillonnage]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '12500'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour un caractère de proportion $p$ dans une population, on admet que la fréquence $F_n$ observée sur un échantillon de taille $n$ vérifie
$$
P\left(|F_n-p|<\frac{\sqrt5}{\sqrt n}\right)\geq 0{,}95\quad\text{pour tout }p.
$$
Quelle taille minimale $n$ faut-il pour que cet intervalle ait une demi-largeur au plus égale à $0{,}02$ ?

## Indices
1. Résous $\frac{\sqrt5}{\sqrt n}\leq 0{,}02$.
2. Élève au carré : les deux membres sont positifs.

## Étape clé
L'élévation au carré, licite car les deux membres sont positifs, qui donne $n\geq\frac{5}{0{,}0004}$.

## Corrigé
Les deux membres étant positifs,
$$
\frac{\sqrt5}{\sqrt n}\leq 0{,}02\iff\frac{5}{n}\leq 0{,}0004\iff n\geq\frac{5}{0{,}0004}=12\,500.
$$
Il faut un échantillon d'au moins $12\,500$ individus. Cette taille garantit le résultat pour tout $p$ ; elle est très prudente, car l'inégalité de Bienaymé-Tchebychev est grossière.

## Erreurs fréquentes
- Oublier d'élever $\sqrt5$ au carré et trouver $n\geq 5590$ environ.
