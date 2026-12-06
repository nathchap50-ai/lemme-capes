---
id: bases-orthonormees-qcm-1
notions: [bases-orthonormees]
geste: appliquer
difficulte: 2
duree: 4
confusions: [gram-schmidt-mal-conduit]
origine: lemme
relecture: a-relire
---

## Question
Dans $\mathbb{R}^3$ usuel, on applique le procédé de Gram-Schmidt à $u_1=(1,0,1)$, $u_2=(1,1,0)$. Quelles affirmations sont vraies ?

## Choix
- [x] $e_1=\frac{1}{\sqrt2}(1,0,1)$.
  > Juste : on normalise $u_1$.
- [x] $v_2=u_2-\langle u_2,e_1\rangle e_1=\left(\frac12,1,-\frac12\right)$.
  > Juste : $\langle u_2,e_1\rangle=\frac{1}{\sqrt2}$, donc on retire $\frac12(1,0,1)$.
- [x] $e_2=\frac{1}{\sqrt6}(1,2,-1)$.
  > Juste : $\|v_2\|^2=\frac14+1+\frac14=\frac32$, et $\frac{v_2}{\|v_2\|}=\frac{(1,2,-1)}{\sqrt6}$.
- [ ] $v_2=u_2-\langle u_2,u_1\rangle u_1=(0,1,-1)$.
  > Faux : $u_1$ n'est pas unitaire ; ce vecteur n'est d'ailleurs pas orthogonal à $u_1$ ($\langle(0,1,-1),(1,0,1)\rangle=-1$).
