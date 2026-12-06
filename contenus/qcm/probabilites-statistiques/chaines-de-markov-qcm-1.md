---
id: chaines-de-markov-qcm-1
notions: [chaines-de-markov]
geste: appliquer
difficulte: 2
duree: 3
confusions: [markov-convention-matrice]
origine: lemme
relecture: a-relire
---

## Question
Chaque jour est beau (état $1$) ou pluvieux (état $2$). La matrice de transition est $P=\begin{pmatrix}0{,}7&0{,}3\\0{,}6&0{,}4\end{pmatrix}$ (ligne $i$ : loi du lendemain sachant l'état $i$). Il fait beau aujourd'hui. Quelle est la probabilité qu'il fasse beau dans deux jours ?

## Choix
- [x] $0{,}67$
  > Juste : $\pi_1=(1,0)P=(0{,}7;\,0{,}3)$ puis $\pi_2=\pi_1P$, de première coordonnée $0{,}7\times 0{,}7+0{,}3\times 0{,}6=0{,}67$.
- [ ] $0{,}49$
  > Faux : c'est la probabilité qu'il fasse beau **les deux** jours suivants ; on oublie le chemin beau → pluie → beau.
- [ ] $0{,}7$
  > Faux : c'est la probabilité qu'il fasse beau demain.
- [ ] $\frac23$
  > Faux : c'est la limite de la probabilité de beau temps quand $n\to+\infty$ (loi invariante), pas sa valeur à deux jours.
