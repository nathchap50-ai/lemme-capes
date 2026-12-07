---
id: formule-du-binome-qcm-2
notions: [calcul-matriciel, formule-du-binome]
utilise: [transposition]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [binome-newton-sans-commutation]
origine: lemme
relecture: a-relire
---

## Question
Soient $A,B\in\mathcal{M}_p(\mathbb{R})$ et $n\geq 2$. Dans quels cas peut-on affirmer que $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$ ?

## Choix
- [x] Quand $A=\lambda I_p$ avec $\lambda\in\mathbb{R}$, et $B$ quelconque.
  > Juste : $\lambda I_p$ commute avec toute matrice, ce qui est la seule hypothèse de la formule.
- [x] Quand $A$ et $B$ sont toutes deux diagonales.
  > Juste : deux matrices diagonales commutent (le produit se fait coefficient diagonal par coefficient diagonal).
- [ ] Quand $A$ et $B$ sont toutes deux symétriques.
  > Faux : deux matrices symétriques ne commutent pas en général. Avec $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $AB=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $BA=\begin{pmatrix}0&0\\1&0\end{pmatrix}$.
- [ ] Toujours, puisque la formule est vraie dans $\mathbb{R}$.
  > Faux : la preuve utilise $ab=ba$ pour regrouper les termes. Pour des matrices, $(A+B)^2=A^2+AB+BA+B^2$, qui diffère de $A^2+2AB+B^2$ dès que $AB\neq BA$.
