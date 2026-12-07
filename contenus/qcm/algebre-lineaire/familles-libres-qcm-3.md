---
id: familles-libres-qcm-3
notions: [familles-libres]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour quelles valeurs du réel $a$ la famille $\big((1,1,a),(1,a,1),(a,1,1)\big)$ est-elle libre dans $\mathbb{R}^3$ ?

## Choix
- [x] Pour $a\notin\{1,-2\}$.
  > Juste : écrivons $\alpha(1,1,a)+\beta(1,a,1)+\gamma(a,1,1)=0$. La somme des trois équations donne $(a+2)(\alpha+\beta+\gamma)=0$ ; les différences des deux premières et des deux dernières donnent $(a-1)(\gamma-\beta)=0$ et $(a-1)(\beta-\alpha)=0$. Pour $a\notin\{1,-2\}$, on obtient $\alpha=\beta=\gamma$ et $3\alpha=0$. (Plus loin : le déterminant vaut $-(a-1)^2(a+2)$.)
- [ ] Pour $a\neq 1$.
  > Faux : pour $a=-2$, la somme des trois vecteurs $(1,1,-2)+(1,-2,1)+(-2,1,1)$ est nulle.
- [ ] Pour $a\neq 0$.
  > Faux : pour $a=0$, la famille $\big((1,1,0),(1,0,1),(0,1,1)\big)$ est libre (cas $a\notin\{1,-2\}$) ; et pour $a=1$, qui n'est pas exclu ici, les trois vecteurs sont égaux.
- [ ] Pour tout $a$.
  > Faux : pour $a=1$, les trois vecteurs valent $(1,1,1)$.
