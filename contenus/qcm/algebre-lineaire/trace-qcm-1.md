---
id: trace-qcm-1
notions: [trace]
geste: rappeler
difficulte: 1
duree: 2
profils: [capes-ext-bac3-2027]
confusions: [trace-multiplicative, trace-permutation-quelconque, invariants-suffisants-similitude]
origine: lemme
relecture: a-relire
---

## Question
Soient $A,B,C\in\mathcal{M}_n(\mathbb{K})$. Quelle affirmation est toujours vraie ?

## Choix
- [x] $\operatorname{tr}(ABC)=\operatorname{tr}(CAB)$
  > Juste : on applique $\operatorname{tr}(MN)=\operatorname{tr}(NM)$ avec $M=AB$ et $N=C$.
- [ ] $\operatorname{tr}(AB)=\operatorname{tr}A\,\operatorname{tr}B$
  > Faux : avec $A=B=I_2$, on obtient $2$ à gauche et $4$ à droite.
- [ ] $\operatorname{tr}(ABC)=\operatorname{tr}(ACB)$
  > Faux : ce n'est pas une permutation circulaire. Avec $A=E_{11}$, $B=E_{12}$, $C=E_{21}$, on trouve $1$ et $0$.
- [ ] Si $\operatorname{tr}A=\operatorname{tr}B$, alors $A$ et $B$ sont semblables.
  > Faux : $I_2$ et $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont la même trace, mais $I_2$ n'est semblable qu'à elle-même.
