---
id: polynomes-endomorphisme-qcm-1
notions: [polynomes-endomorphisme]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [racine-annulateur-donc-vp]
origine: lemme
relecture: a-relire
---

## Question
Soit $A\in\mathcal{M}_n(\mathbb{R})$ telle que $A^2=A$. Que peut-on affirmer ?

## Choix
- [x] $\operatorname{Sp}(A)\subset\{0,1\}$
  > Juste : $X^2-X$ annule $A$, et toute valeur propre est racine d'un polynôme annulateur.
- [ ] $\operatorname{Sp}(A)=\{0,1\}$
  > Faux : $A=I_n$ vérifie $A^2=A$ et $\operatorname{Sp}(A)=\{1\}$ ; une racine d'un annulateur n'est pas forcément valeur propre.
- [ ] $A=0$ ou $A=I_n$
  > Faux : $E_{11}$ vérifie $E_{11}^2=E_{11}$ (c'est un projecteur), sans être $0$ ni $I_n$ si $n\geq 2$.
- [ ] $A$ est inversible.
  > Faux : la matrice nulle convient. Le terme constant de $X^2-X$ est nul, on ne peut pas en déduire d'inverse.
