---
id: matrices-equivalentes-semblables-qcm-2
notions: [matrices-equivalentes-semblables]
geste: rappeler
difficulte: 1
duree: 2
confusions: [equivalence-similitude-confondues]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sont vraies ?

## Choix
- [x] Deux matrices de $\mathcal{M}_{n,p}(\mathbb{K})$ sont équivalentes si et seulement si elles ont le même rang.
  > Juste : toute matrice de rang $r$ est équivalente à $J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$.
- [ ] Deux matrices carrées de même rang sont semblables.
  > Faux : $\operatorname{diag}(1,0)$ et $\operatorname{diag}(2,0)$ ont le même rang mais des traces différentes.
- [x] Deux matrices semblables ont même trace et même rang.
  > Juste : $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$, et multiplier par des matrices inversibles ne change pas le rang.
- [x] Deux matrices semblables sont équivalentes.
  > Juste : $B=P^{-1}AP$ est de la forme $QAP$ avec $Q=P^{-1}$.
