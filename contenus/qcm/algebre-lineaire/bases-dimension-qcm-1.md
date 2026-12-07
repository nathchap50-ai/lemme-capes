---
id: bases-dimension-qcm-1
notions: [bases-dimension]
geste: rappeler
difficulte: 1
duree: 2
confusions: [corps-de-base-oublie, n-vecteurs-donc-base]
origine: lemme
relecture: a-relire
---

## Question
On note $\mathcal{P}_n$ l'espace des fonctions polynomiales réelles de degré au plus $n$. Quelles égalités sont justes ?

## Choix
- [x] $\dim\mathcal{P}_n=n+1$
  > Juste : les fonctions $x\mapsto x^k$, $0\leq k\leq n$, forment une base ; il y en a $n+1$.
- [x] $\dim\mathcal{M}_{2,3}(\mathbb{R})=6$
  > Juste : les matrices élémentaires $E_{ij}$, $1\leq i\leq 2$, $1\leq j\leq 3$, forment une base.
- [ ] $\dim_{\mathbb{R}}\mathbb{C}=1$
  > Faux : sur $\mathbb{R}$, $(1,i)$ est une base, donc $\dim_{\mathbb{R}}\mathbb{C}=2$. C'est $\dim_{\mathbb{C}}\mathbb{C}$ qui vaut $1$.
- [x] $\dim\{P\in\mathcal{P}_3,\ P(1)=0\}=3$
  > Juste : pour $P(x)=a+bx+cx^2+dx^3$, la condition est la seule équation $a+b+c+d=0$ ; on obtient $P=b(x-1)+c(x^2-1)+d(x^3-1)$, et ces trois fonctions sont libres (degrés distincts).
