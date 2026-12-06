---
id: isometries-espace-qcm-2
notions: [isometries-espace]
geste: appliquer
difficulte: 2
duree: 4
confusions: [signe-angle-rotation-par-la-trace, angle-rotation-sans-orientation]
origine: lemme
relecture: a-relire
---

## Question
Dans une base orthonormée directe $(e_1,e_2,e_3)$, $A=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&1\end{pmatrix}$. Quelles affirmations sont vraies ?

## Choix
- [x] $A$ est une rotation d'axe $\mathbb{R}e_3$.
  > Juste : $\det A=1$ et $\ker(A-I_3)=\mathbb{R}e_3$.
- [x] La trace donne $\cos\theta=0$.
  > Juste : $\frac{\mathrm{tr}A-1}{2}=\frac{1-1}{2}$.
- [x] Avec l'axe orienté par $e_3$, l'angle est $\frac\pi2$.
  > Juste : $\det(e_3,e_1,Ae_1)=\det(e_3,e_1,e_2)=1>0$, donc $\sin\theta>0$.
- [ ] L'angle est $\frac\pi2$ quelle que soit l'orientation de l'axe.
  > Faux : avec l'axe orienté par $-e_3$, l'angle devient $-\frac\pi2$.
