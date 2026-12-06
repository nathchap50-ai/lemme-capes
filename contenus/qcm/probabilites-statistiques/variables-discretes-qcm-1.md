---
id: variables-discretes-qcm-1
notions: [variables-discretes]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [esperance-sans-convergence]
origine: lemme
relecture: a-relire
---

## Question
Soit $X$ à valeurs dans $\mathbb{N}^*$ telle que $P(X=n)=\dfrac{1}{n(n+1)}$ pour tout $n\geq 1$. Quelles affirmations sont vraies ?

## Choix
- [x] Ces nombres définissent bien une loi de probabilité.
  > Juste : ils sont positifs et $\frac{1}{n(n+1)}=\frac1n-\frac{1}{n+1}$, donc la somme est télescopique et vaut $1$.
- [x] Pour tout $n\geq 1$, $P(X\geq n)=\frac1n$.
  > Juste : $\sum_{k\geq n}\left(\frac1k-\frac{1}{k+1}\right)=\frac1n$.
- [ ] $X$ admet une espérance, car $P(X=n)\to 0$.
  > Faux : la série $\sum n\cdot\frac{1}{n(n+1)}=\sum\frac{1}{n+1}$ diverge ; $X$ n'admet pas d'espérance.
- [ ] $E(X)=\sum_{n\geq 1}\frac{1}{n+1}$ est un réel que l'on peut calculer.
  > Faux : cette série diverge vers $+\infty$ ; on ne peut pas écrire $E(X)$ comme un réel.
