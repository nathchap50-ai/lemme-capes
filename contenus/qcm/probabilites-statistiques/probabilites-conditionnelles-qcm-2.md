---
id: probabilites-conditionnelles-qcm-2
notions: [probabilites-conditionnelles]
geste: appliquer
difficulte: 2
duree: 3
confusions: [conditionnelle-et-intersection]
origine: lemme
relecture: a-relire
---

## Question
Une urne contient $3$ boules rouges et $2$ noires. On tire successivement deux boules sans remise. On note $R_1$ et $R_2$ les événements « la première (la seconde) boule est rouge ». Quelles affirmations sont vraies ?

## Choix
- [x] $P_{R_1}(R_2)=\frac12$.
  > Juste : après le tirage d'une rouge, il reste $2$ rouges sur $4$ boules.
- [ ] $P(R_1\cap R_2)=\frac12$.
  > Faux : $P(R_1\cap R_2)=P(R_1)P_{R_1}(R_2)=\frac35\times\frac12=\frac{3}{10}$.
- [x] $P_{R_2}(R_1)=\frac12$.
  > Juste : $P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac35$, donc $P_{R_2}(R_1)=\frac{3/10}{3/5}=\frac12$. Ici les deux conditionnements donnent la même valeur car $P(R_1)=P(R_2)$, ce qui n'est pas le cas en général.
- [ ] $P_{R_1}(R_2)+P_{\overline{R_1}}(R_2)=1$.
  > Faux : $\frac12+\frac34=\frac54$. La probabilité conditionnelle est une probabilité en l'événement conditionné, pas en l'événement conditionnant.
