---
id: determinant-endomorphisme-qcm-3
notions: [determinant-endomorphisme]
geste: rappeler
difficulte: 2
duree: 2
confusions: [det-famille-sans-base, det-homogeneite]
origine: lemme
relecture: a-relire
---

## Question
Soit $E$ de dimension $n\geq 2$. Quelles affirmations sont vraies ?

## Choix
- [ ] Le déterminant d'une famille de $n$ vecteurs ne dépend pas de la base choisie.
  > Faux : dans $\mathbb{R}^2$, $\det_{\mathcal{B}}(e_1,e_2)=1$ dans la base canonique et $\frac12$ dans la base $(2e_1,e_2)$.
- [x] La nullité de $\det_{\mathcal{B}}(x_1,\dots,x_n)$ ne dépend pas de la base $\mathcal{B}$.
  > Juste : elle équivaut à « la famille est liée ».
- [x] Le déterminant d'un endomorphisme ne dépend pas de la base.
  > Juste : $\det(P^{-1}AP)=\det A$.
- [ ] $\det(2\,\mathrm{id}_E)=2$.
  > Faux : $\det(2\,\mathrm{id}_E)=2^n$.
