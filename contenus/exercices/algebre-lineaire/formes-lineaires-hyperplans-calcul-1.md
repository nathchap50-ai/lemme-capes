---
id: formes-lineaires-hyperplans-calcul-1
type: calcul
titre: "Calculer une base duale"
notions: [formes-lineaires-hyperplans]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [base-duale-locale]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^3$, on pose $b_1=(1,1,0)$, $b_2=(0,1,1)$, $b_3=(1,0,1)$.
1. Montre que $\mathcal{B}=(b_1,b_2,b_3)$ est une base de $\mathbb{R}^3$.
2. Détermine sa base duale $(b_1^*,b_2^*,b_3^*)$.

## Indices
1. Cherche $\alpha,\beta,\gamma$ tels que $(x,y,z)=\alpha b_1+\beta b_2+\gamma b_3$ ; si le système a toujours une unique solution, c'est une base.
2. $b_1^*(x,y,z)=\alpha$, $b_2^*(x,y,z)=\beta$, $b_3^*(x,y,z)=\gamma$.
3. Additionne les trois équations.

## Étape clé
Résoudre le système $x=\alpha+\gamma$, $y=\alpha+\beta$, $z=\beta+\gamma$ : la somme donne $\alpha+\beta+\gamma=\frac{x+y+z}{2}$.

## Corrigé
On cherche $(\alpha,\beta,\gamma)$ tel que $(x,y,z)=\alpha b_1+\beta b_2+\gamma b_3$, soit
$$
x=\alpha+\gamma,\qquad y=\alpha+\beta,\qquad z=\beta+\gamma.
$$
En sommant, $\alpha+\beta+\gamma=S$ avec $S=\frac{x+y+z}{2}$. Donc $\alpha=S-(\beta+\gamma)=S-z$, $\beta=S-x$, $\gamma=S-y$.

**1.** Pour tout $(x,y,z)$, le système a une unique solution : $\mathcal{B}$ est une base.

**2.**
$$
b_1^*(x,y,z)=\frac{x+y-z}{2},\qquad b_2^*(x,y,z)=\frac{-x+y+z}{2},\qquad b_3^*(x,y,z)=\frac{x-y+z}{2}.
$$
**Contrôle.** $b_1^*(b_1)=\frac{1+1-0}{2}=1$, $b_1^*(b_2)=\frac{0+1-1}{2}=0$, $b_1^*(b_3)=\frac{1+0-1}{2}=0$ ; de même pour les deux autres.

## Erreurs fréquentes
- Prendre pour $b_i^*$ la forme $x\mapsto\langle b_i,x\rangle$ : on aurait $b_1^*(b_1)=2$ et $b_1^*(b_2)=1$.
