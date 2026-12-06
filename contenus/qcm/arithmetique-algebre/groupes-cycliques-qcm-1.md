---
id: groupes-cycliques-qcm-1
notions: [groupes-cycliques]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quels sont les générateurs du groupe $(\mathbb{Z}/10\mathbb{Z}, +)$ ?

## Choix
- [x] $\bar 1, \bar 3, \bar 7, \bar 9$
  > Juste : ce sont les $\bar k$ avec $\operatorname{pgcd}(k, 10) = 1$ ; il y en a $\varphi(10) = 4$.
- [ ] $\bar 1, \bar 2, \bar 3, \bar 5, \bar 7$
  > Faux : $\bar 2$ n'engendre que les classes paires, $\bar 5$ que $\{\bar 0, \bar 5\}$.
- [ ] $\bar 1$ seulement
  > Faux : par exemple $\bar 3$ est d'ordre $10 / \operatorname{pgcd}(3, 10) = 10$.
- [ ] $\bar 3, \bar 7$, les nombres premiers impairs
  > Faux : $\bar 1$ et $\bar 9$ sont aussi générateurs ; ce qui compte est d'être premier **avec** $10$.
