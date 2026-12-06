---
id: series-alternees-qcm-2
notions: [series-alternees]
geste: appliquer
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On approche $\ln2=\sum_{k=1}^{+\infty}\dfrac{(-1)^{k+1}}{k}$ par la somme partielle $S_n=\sum_{k=1}^{n}\dfrac{(-1)^{k+1}}{k}$. Coche les affirmations exactes.

## Choix
- [x] $|\ln2-S_n|\leq\dfrac{1}{n+1}$.
  > Juste : $\left(\frac1k\right)$ décroît vers $0$, et le reste est majoré en valeur absolue par son premier terme, $\frac{1}{n+1}$.
- [x] Pour $n$ pair, $S_n\leq\ln2$.
  > Juste : le reste $\ln2-S_n$ a le signe de son premier terme $\frac{(-1)^{n+2}}{n+1}$, positif pour $n$ pair.
- [ ] Il suffit de $n=10$ pour garantir $|\ln2-S_n|\leq10^{-3}$.
  > Faux : $S_{10}\approx0{,}6456$, à environ $0{,}05$ de $\ln2\approx0{,}6931$. La majoration $\frac1{n+1}$ garantit $10^{-3}$ dès que $n\geq999$ ; la convergence est lente.
- [ ] Pour $n$ impair, $S_n\leq\ln2$.
  > Faux : pour $n$ impair, le premier terme du reste, $\frac{(-1)^{n+2}}{n+1}$, est négatif, donc $\ln2\leq S_n$. Par exemple $S_1=1>\ln2$.
