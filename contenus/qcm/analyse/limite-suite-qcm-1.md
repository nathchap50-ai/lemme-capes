---
id: limite-suite-qcm-1
notions: [limite-suite]
geste: rappeler
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles propositions traduisent exactement « la suite $(u_n)$ converge vers le réel $\ell$ » ?

## Choix
- [x] $\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |u_n - \ell| < \varepsilon$
  > C'est la définition, avec une inégalité stricte ; elle est équivalente à la version large, car $\varepsilon$ est arbitraire (appliquer l'une avec $\frac\varepsilon2$ donne l'autre).
- [x] $\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$
  > C'est la définition du cours.
- [ ] $\exists N \in \mathbb{N},\ \forall \varepsilon > 0,\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$
  > Le rang ne dépend plus de $\varepsilon$ : cela impose $u_n = \ell$ pour $n \geq N$ (suite stationnaire). $\frac1n$ converge vers $0$ sans vérifier cela.
- [ ] $\forall \varepsilon > 0,\ \exists n \in \mathbb{N},\ |u_n - \ell| \leq \varepsilon$
  > Un seul terme proche de $\ell$ ne suffit pas : $(-1)^n$ vérifie cette propriété avec $\ell = 1$ et diverge.
