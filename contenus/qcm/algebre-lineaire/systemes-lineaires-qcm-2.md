---
id: systemes-lineaires-qcm-2
notions: [systemes-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [plus-inconnues-donc-solutions]
origine: lemme
relecture: a-relire
---

## Question
Soit $A\in\mathcal{M}_{n,p}(\mathbb{R})$ et $B\in\mathcal{M}_{n,1}(\mathbb{R})$. Quelles affirmations sont vraies ?

## Choix
- [x] Si $n=p$ et si $AX=0$ n'a que la solution nulle, alors $AX=B$ a une unique solution pour tout $B$.
  > Juste : $A$ carrée et $\operatorname{Ker}A=\{0\}$, donc $A$ est inversible.
- [ ] Si $p>n$, alors $AX=B$ a une infinité de solutions.
  > Faux : le système peut être incompatible, par exemple $x+y+z=0$ et $x+y+z=1$.
- [x] Si $p>n$, alors $AX=0$ a une infinité de solutions.
  > Juste : $\dim\operatorname{Ker}A=p-\operatorname{rg}A\geq p-n\geq 1$.
- [ ] Si $AX=B$ a deux solutions distinctes, il en a exactement deux.
  > Faux : si $X_1\neq X_2$ sont solutions, $X_1+t(X_2-X_1)$ l'est pour tout $t$.
