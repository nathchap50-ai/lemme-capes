---
id: rang-matrice-qcm-2
notions: [rang-matrice]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [rang-somme-produit-egalites]
origine: lemme
relecture: a-relire
---

## Question
Soient $A,B\in\mathcal{M}_n(\mathbb{K})$. Quelles affirmations sont vraies en général ?

## Choix
- [x] $\operatorname{rg}(AB)\leq\operatorname{rg}A$
  > Juste : $\operatorname{Im}(AB)\subset\operatorname{Im}A$.
- [ ] $\operatorname{rg}(AB)=\min(\operatorname{rg}A,\operatorname{rg}B)$
  > Faux : $E_{12}$ est de rang $1$ et $E_{12}E_{12}=0$.
- [ ] $\operatorname{rg}(A+B)=\operatorname{rg}A+\operatorname{rg}B$
  > Faux : $\operatorname{rg}(I_n+(-I_n))=0$.
- [x] Si $B$ est inversible, $\operatorname{rg}(AB)=\operatorname{rg}A$.
  > Juste : multiplier par une matrice inversible ne change pas le rang ($\operatorname{Im}(AB)=\operatorname{Im}A$ car $B$ est surjective).
