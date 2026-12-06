---
id: algorithme-euclide-qcm-2
notions: [algorithme-euclide]
geste: rediger-preuve
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles justifications sont correctes et suffisantes pour prouver que l'algorithme d'Euclide (appliqué à $a \in \mathbb{N}$, $b \in \mathbb{N}^*$) s'arrête ?

## Choix
- [ ] « Les restes diminuent. »
  > Insuffisant : une suite de réels strictement décroissante peut être infinie ($1/n$) ; il faut préciser qu'il s'agit d'entiers naturels.
- [x] « Tant qu'ils sont non nuls, les restes forment une suite strictement décroissante d'entiers naturels, qui ne peut être infinie. »
  > Juste : $0 \leq r_{k+1} < r_k$, et il n'existe pas de suite infinie strictement décroissante dans $\mathbb{N}$.
- [x] « $r_1 = b$ et chaque étape fait baisser le reste d'au moins $1$ ; il y a donc au plus $b$ divisions. »
  > Juste : c'est le même argument rendu quantitatif (le majorant $b$ est grossier, mais correct).
- [ ] « Le PGCD existe, donc l'algorithme le trouve. »
  > Faux : l'existence du résultat ne prouve pas que l'algorithme termine.
