---
id: ensembles-denombrables-qcm-3
notions: [ensembles-denombrables]
geste: verifier-hypotheses
difficulte: 3
duree: 3
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour montrer que $[0, 1[$ n'est pas dénombrable, on suppose qu'une suite $(x_n)$ l'énumère et on construit $y = 0{,}d_1 d_2 d_3\ldots$ en choisissant $d_{n+1}$ différent de la $(n+1)$-ième décimale de $x_n$ (développement propre). Quelles affirmations sont justes ?

## Choix
- [x] On impose $d_{n+1} \notin \{0, 9\}$ pour que le développement de $y$ soit le seul développement de $y$.
  > Un réel dont aucune décimale n'est $0$ ou $9$ n'est pas décimal et a un unique développement : comparer décimale par décimale est alors légitime.
- [ ] La précaution sur $0$ et $9$ est inutile : deux réels égaux ont les mêmes décimales.
  > Faux : $0{,}1 = 0{,}0999\ldots$. Sans précaution, $y$ pourrait égaler un $x_n$ écrit autrement.
- [x] Le réel $y$ appartient à $[0, 1[$ et diffère de chaque $x_n$.
  > Ses décimales sont dans $\llbracket 1, 8 \rrbracket$, donc $0 < y < 1$ ; et sa $(n+1)$-ième décimale diffère de celle de $x_n$.
- [ ] Le même argument, appliqué aux développements décimaux des rationnels, montre que $\mathbb{Q} \cap [0, 1[$ n'est pas dénombrable.
  > Le réel $y$ construit n'a aucune raison d'être rationnel : l'argument ne produit pas d'élément de $\mathbb{Q}$ manquant. D'ailleurs $\mathbb{Q}$ est dénombrable.
