---
id: matrices-equivalentes-semblables-qcm-3
notions: [matrices-equivalentes-semblables]
geste: appliquer
difficulte: 2
duree: 3
confusions: [equivalence-similitude-confondues]
origine: lemme
relecture: a-relire
---

## Question
On compare $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ et $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$. Quelles affirmations sont vraies ?

## Choix
- [x] $A$ et $B$ sont équivalentes.
  > Juste : toutes deux sont de rang $1$.
- [ ] $A$ et $B$ sont semblables.
  > Faux : $\operatorname{tr}A=5$ et $\operatorname{tr}B=1$.
- [x] $A$ est semblable à $\begin{pmatrix}0&0\\0&5\end{pmatrix}$.
  > Juste : avec $u=(2,-1)$ et $v=(1,2)$, non colinéaires, on a $Au=0$ et $Av=(5,10)=5v$ ; si $P$ a pour colonnes $u$ et $v$, alors $P^{-1}AP=\operatorname{diag}(0,5)$.
- [ ] $A$ et $B$ ne sont pas équivalentes, puisqu'elles ne sont pas semblables.
  > Faux : l'équivalence est une relation bien plus faible que la similitude.
