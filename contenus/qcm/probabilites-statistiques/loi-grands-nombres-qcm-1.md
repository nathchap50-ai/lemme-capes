---
id: loi-grands-nombres-qcm-1
notions: [loi-grands-nombres]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On lance $n$ fois une pièce équilibrée et $F_n$ est la fréquence de pile. À partir de quelle valeur de $n$ la majoration $P(|F_n-\frac12|\geq 0{,}05)\leq\frac{1}{4n\varepsilon^2}$ garantit-elle une probabilité au plus égale à $0{,}1$ ?

## Choix
- [x] $n\geq 1000$
  > Juste : $\frac{1}{4n\times 0{,}0025}=\frac{100}{n}\leq 0{,}1$ équivaut à $n\geq 1000$.
- [ ] $n\geq 100$
  > Faux : pour $n=100$, la majoration vaut $1$ et n'apporte rien.
- [ ] $n\geq 10\,000$
  > Faux : cette valeur convient, mais ce n'est pas la plus petite ; on a pris $\varepsilon^2=0{,}000\,25$ au lieu de $0{,}0025$.
- [ ] $n\geq 50$
  > Faux : on a oublié le carré de $\varepsilon$ en écrivant $\frac{1}{4n\times 0{,}05}\leq 0{,}1$. Pour $n=50$, la vraie majoration vaut $2$ et n'apporte rien.
