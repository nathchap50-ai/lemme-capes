---
id: chaines-de-markov-qcm-2
notions: [chaines-de-markov]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la loi invariante de la chaîne de matrice de transition $P=\begin{pmatrix}0{,}7&0{,}3\\0{,}6&0{,}4\end{pmatrix}$ ?

## Choix
- [x] $\left(\frac23,\frac13\right)$
  > Juste : avec $a=0{,}3$ et $b=0{,}6$, $\pi=\left(\frac{b}{a+b},\frac{a}{a+b}\right)$. Vérification : $\frac23\times 0{,}7+\frac13\times 0{,}6=\frac23$.
- [ ] $\left(\frac12,\frac12\right)$
  > Faux : $\left(\frac12,\frac12\right)P=(0{,}65;\,0{,}35)\neq\left(\frac12,\frac12\right)$.
- [ ] $\left(\frac13,\frac23\right)$
  > Faux : les coordonnées sont inversées ; l'état $1$, plus « retenant », doit avoir le plus grand poids.
- [ ] $(0{,}7;\,0{,}3)$
  > Faux : c'est la première ligne de $P$, la loi du lendemain d'un beau jour.
