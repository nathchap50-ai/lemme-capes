---
id: probabilites-conditionnelles-qcm-3
notions: [probabilites-conditionnelles]
geste: rappeler
difficulte: 2
duree: 2
confusions: [conditionnement-inverse]
origine: lemme
relecture: a-relire
---

## Question
Soient $A$ et $B$ deux événements avec $P(A)>0$ et $P(B)>0$. Quelles affirmations sont toujours vraies ?

## Choix
- [x] $P_B(\overline{A})=1-P_B(A)$.
  > Juste : $P_B$ est une probabilité sur $\Omega$, elle vérifie la règle du contraire.
- [x] $P_B(A)\geq P(A\cap B)$.
  > Juste : $P(A\cap B)=P(B)P_B(A)$ et $P(B)\leq 1$.
- [ ] $P_B(A)=P_A(B)$.
  > Faux : avec un dé équilibré, $A=\{6\}$, $B=\{2,4,6\}$, on a $P_B(A)=\frac13$ et $P_A(B)=1$. L'égalité n'a lieu que si $P(A)=P(B)$ (ou $P(A\cap B)=0$).
- [ ] $P_B(A)\leq P(A)$.
  > Faux : dans l'exemple précédent, $P_B(A)=\frac13>\frac16=P(A)$. Savoir que $B$ est réalisé peut rendre $A$ plus probable.
