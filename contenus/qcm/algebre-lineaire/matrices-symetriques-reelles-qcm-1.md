---
id: matrices-symetriques-reelles-qcm-1
notions: [matrices-symetriques-reelles]
geste: appliquer
difficulte: 1
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [normalisation-oubliee]
origine: lemme
relecture: a-relire
---

## Question
Soit $S=\begin{pmatrix}3&1\\1&3\end{pmatrix}$. Quel couple $(O,D)$ vérifie $S=ODO^{\top}$ avec $O$ orthogonale ?

## Choix
- [x] $O=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(4,2)$
  > Juste : $S(1,1)^{\top}=4(1,1)^{\top}$ et $S(1,-1)^{\top}=2(1,-1)^{\top}$, et les colonnes de $O$ sont orthonormées.
- [ ] $O=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(4,2)$
  > Faux : les colonnes sont orthogonales mais de norme $\sqrt2$ ; $O^{\top}O=2I_2$, donc $O^{-1}\neq O^{\top}$.
- [ ] $O=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(2,4)$
  > Faux : la première colonne $(1,1)$ est associée à la valeur propre $4$ ; l'ordre de $D$ doit suivre celui des colonnes.
- [ ] $O=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $D=\operatorname{diag}(4,2)$
  > Faux : la première colonne $(1,-1)$ est associée à $2$, pas à $4$.
