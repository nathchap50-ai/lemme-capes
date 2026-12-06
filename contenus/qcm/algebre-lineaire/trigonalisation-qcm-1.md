---
id: trigonalisation-qcm-1
notions: [trigonalisation]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [reelle-donc-trigonalisable]
origine: lemme
relecture: a-relire
---

## Question
Soit $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Quelles affirmations sont vraies ?

## Choix
- [ ] $R$ est trigonalisable sur $\mathbb{R}$, comme toute matrice réelle.
  > Faux : $\chi_R=X^2+1$ n'est pas scindé sur $\mathbb{R}$. Une matrice triangulaire réelle semblable à $R$ aurait ses valeurs propres réelles sur la diagonale.
- [x] $R$ est trigonalisable sur $\mathbb{C}$.
  > Juste : sur $\mathbb{C}$, $\chi_R=(X-i)(X+i)$ est scindé ; $R$ y est même diagonalisable.
- [x] $R$ n'a aucun vecteur propre dans $\mathbb{R}^2$.
  > Juste : aucune valeur propre réelle.
- [ ] $R$ est triangulaire par blocs, donc trigonalisable.
  > Faux : la trigonalisabilité exige des blocs diagonaux de taille $1$.
