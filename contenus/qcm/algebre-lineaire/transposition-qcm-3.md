---
id: transposition-qcm-3
notions: [transposition]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [corps-de-base-oublie]
origine: lemme
relecture: a-relire
---

## Question
Pour une colonne $X$, l'implication « $X^{\top}X=0\implies X=0$ » est-elle vraie ?

## Choix
- [x] Oui pour $X\in\mathcal{M}_{n,1}(\mathbb{R})$.
  > Juste : $X^{\top}X=\sum_ix_i^2$, somme de carrés réels, nulle seulement si tous les $x_i$ sont nuls.
- [ ] Oui pour $X\in\mathcal{M}_{n,1}(\mathbb{C})$.
  > Faux : pour $X=\begin{pmatrix}1\\i\end{pmatrix}$, $X^{\top}X=1+i^2=0$. Sur $\mathbb{C}$, c'est $\overline{X}^{\top}X=\sum|x_i|^2$ qu'il faut utiliser.
- [ ] Oui, car $X^{\top}X$ est le carré de la norme de $X$, quel que soit le corps.
  > Faux : cette interprétation n'est valable que sur $\mathbb{R}$.
- [ ] Non, même sur $\mathbb{R}$.
  > Faux : sur $\mathbb{R}$ l'implication est vraie.
