---
id: noyau-image-qcm-2
notions: [noyau-image]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [injective-surjective-dimension-infinie]
origine: lemme
relecture: a-relire
---

## Question
Soit $D:\mathbb{R}[X]\to\mathbb{R}[X]$, $P\mapsto P'$. Quelles affirmations sont vraies ?

## Choix
- [x] $\operatorname{Ker} D$ est l'ensemble des polynômes constants.
  > Juste : $P'=0$ si et seulement si $P$ est constant.
- [ ] $D$ est injective.
  > Faux : son noyau est la droite des constantes, non réduite à $\{0\}$.
- [x] $D$ est surjective.
  > Juste : tout polynôme $Q=\sum a_kX^k$ est la dérivée de $\sum\frac{a_k}{k+1}X^{k+1}$.
- [ ] La restriction de $D$ à $\mathbb{R}_n[X]$ ($n\geq 1$) est surjective sur $\mathbb{R}_n[X]$.
  > Faux : $X^n$ n'est pas la dérivée d'un polynôme de degré au plus $n$ ; l'image est $\mathbb{R}_{n-1}[X]$.
