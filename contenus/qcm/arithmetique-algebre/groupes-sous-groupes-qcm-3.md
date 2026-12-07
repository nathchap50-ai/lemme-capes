---
id: groupes-sous-groupes-qcm-3
notions: [groupes-sous-groupes]
geste: appliquer
difficulte: 2
duree: 2
confusions: [inverse-produit-ordre-groupe]
origine: lemme
relecture: a-relire
---

## Question
Dans un groupe $G$ quelconque, noté multiplicativement, que vaut $(xyz)^{-1}$ ?

## Choix
- [x] $z^{-1}y^{-1}x^{-1}$
  > Juste : $(xyz)(z^{-1}y^{-1}x^{-1}) = xy(zz^{-1})y^{-1}x^{-1} = e$.
- [ ] $x^{-1}y^{-1}z^{-1}$
  > Faux en général : c'est juste si les éléments commutent. Dans $GL_2(\mathbb{R})$, avec $z = I_2$, $x = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $y = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ : $(xy)^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$, alors que $x^{-1}y^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$.
- [ ] $x^{-1}z^{-1}y^{-1}$
  > Faux : l'ordre n'est ni conservé ni renversé.
- [ ] Il n'existe pas en général.
  > Faux : dans un groupe, tout élément a un inverse, en particulier le produit $xyz$.
