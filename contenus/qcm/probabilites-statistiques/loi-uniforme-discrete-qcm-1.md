---
id: loi-uniforme-discrete-qcm-1
notions: [loi-uniforme-discrete]
geste: appliquer
difficulte: 2
duree: 3
confusions: [uniforme-discrete-formule-continue, intervalle-entiers-mal-compte]
origine: lemme
relecture: a-relire
---

## Question
$X$ suit la loi uniforme sur $\llbracket 0,9\rrbracket$ (un chiffre au hasard). Quelles affirmations sont vraies ?

## Choix
- [x] $E(X)=\frac92$.
  > Juste : $E(X)=\frac{0+9}{2}$, ou $E(X)=\frac{1}{10}(0+1+\dots+9)=\frac{45}{10}$.
- [x] $V(X)=\frac{33}{4}$.
  > Juste : $X+1\sim\mathcal{U}(\llbracket 1,10\rrbracket)$, donc $V(X)=\frac{10^2-1}{12}=\frac{99}{12}=\frac{33}{4}$.
- [ ] $V(X)=\frac{81}{12}$.
  > Faux : $\frac{(b-a)^2}{12}$ est la variance de la loi uniforme continue sur $[a,b]$, pas celle de la loi discrète.
- [ ] $P(X=k)=\frac19$ pour tout $k\in\llbracket 0,9\rrbracket$.
  > Faux : $\llbracket 0,9\rrbracket$ compte $10$ éléments, donc $P(X=k)=\frac{1}{10}$.
