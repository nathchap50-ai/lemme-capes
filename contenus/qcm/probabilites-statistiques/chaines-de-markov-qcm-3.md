---
id: chaines-de-markov-qcm-3
notions: [chaines-de-markov]
geste: rappeler
difficulte: 2
duree: 2
confusions: [markov-convention-matrice, invariante-donc-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $(X_n)$ une chaîne de Markov homogène sur un ensemble fini d'états, de matrice de transition $P$ (lignes de somme $1$), et $\pi_n$ la loi de $X_n$ écrite en ligne. Quelles affirmations sont vraies ?

## Choix
- [x] $\pi_{n+1}=\pi_nP$.
  > Juste : c'est la formule des probabilités totales avec le système complet $(X_n=i)_i$.
- [ ] $\pi_{n+1}=P\pi_n$.
  > Faux : avec la convention « lignes de somme $1$ », la loi est une matrice ligne multipliée à gauche ; $P\pi_n$ n'a même pas de sens si $\pi_n$ est une ligne.
- [x] Il existe au moins une loi invariante.
  > Juste : c'est vrai pour toute chaîne sur un ensemble fini d'états.
- [ ] La suite $(\pi_n)$ converge toujours vers une loi invariante.
  > Faux : pour $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ et $X_0=1$, $\pi_n$ alterne entre $(1,0)$ et $(0,1)$.
