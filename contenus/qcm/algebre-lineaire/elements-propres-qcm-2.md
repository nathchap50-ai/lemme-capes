---
id: elements-propres-qcm-2
notions: [elements-propres]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [corps-de-base-oublie]
origine: lemme
relecture: a-relire
---

## Question
Soit $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Quelles affirmations sont vraies ?

## Choix
- [x] $R$ n'a aucune valeur propre réelle.
  > Juste : si $RX=\lambda X$ avec $\lambda$ réel et $X\neq 0$, alors $R^2X=\lambda^2X=-X$, donc $\lambda^2=-1$, impossible.
- [x] Vue dans $\mathcal{M}_2(\mathbb{C})$, $R$ a pour valeurs propres $i$ et $-i$.
  > Juste : le calcul précédent donne $\lambda^2=-1$, et $R\begin{pmatrix}1\\-i\end{pmatrix}=\begin{pmatrix}i\\1\end{pmatrix}=i\begin{pmatrix}1\\-i\end{pmatrix}$ ; de même $(1,i)$ est vecteur propre pour $-i$.
- [ ] $0$ est valeur propre de $R$.
  > Faux : $\det R=1\neq 0$, $R$ est inversible.
- [ ] Tout vecteur non nul est vecteur propre de $R$, car $R$ est une rotation.
  > Faux : une rotation d'angle $\frac{\pi}{2}$ ne fixe aucune droite de $\mathbb{R}^2$.
