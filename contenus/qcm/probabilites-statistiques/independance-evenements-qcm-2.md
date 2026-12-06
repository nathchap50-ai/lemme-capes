---
id: independance-evenements-qcm-2
notions: [independance-evenements]
geste: rappeler
difficulte: 2
duree: 3
confusions: [incompatibles-et-independants, deux-a-deux-donc-mutuellement]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sont vraies pour des événements d'un espace probabilisé ?

## Choix
- [x] Deux événements incompatibles, tous deux de probabilité non nulle, ne sont pas indépendants.
  > Juste : $P(A\cap B)=0$ alors que $P(A)P(B)>0$.
- [x] Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ le sont.
  > Juste : $P(\overline{A}\cap\overline{B})=1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))$.
- [ ] Si $A$, $B$, $C$ sont deux à deux indépendants, ils sont mutuellement indépendants.
  > Faux : avec deux lancers de pièce, « pile au 1er », « pile au 2e » et « résultats identiques » sont deux à deux indépendants, mais l'intersection des trois a probabilité $\frac14\neq\frac18$.
- [ ] Si $P(A\cap B\cap C)=P(A)P(B)P(C)$, alors $A$, $B$, $C$ sont mutuellement indépendants.
  > Faux : il faut aussi les trois égalités deux à deux. Sur $\llbracket 1,8\rrbracket$ équiprobable, $A=\{1,2,3,4\}$, $B=\{1,5,6,7\}$, $C=\{1,5,6,8\}$ vérifient l'égalité triple mais $P(A\cap B)=\frac18\neq\frac14$.
