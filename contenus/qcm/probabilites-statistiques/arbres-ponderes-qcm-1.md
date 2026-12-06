---
id: arbres-ponderes-qcm-1
notions: [arbres-ponderes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [conditionnement-inverse]
origine: lemme
relecture: a-relire
---

## Question
Un arbre pondéré porte au premier niveau $P(A)=0{,}3$ et $P(\overline{A})=0{,}7$, au second niveau $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}2$. Quelles affirmations sont vraies ?

## Choix
- [x] $P(A\cap B)=0{,}18$.
  > Juste : règle du produit (probabilités composées) : $0{,}3\times 0{,}6=0{,}18$.
- [x] $P(B)=0{,}32$.
  > Juste : règle de la somme (probabilités totales) : $0{,}18+0{,}7\times 0{,}2=0{,}18+0{,}14=0{,}32$.
- [ ] $P_B(A)=0{,}6$.
  > Faux : $0{,}6$ est $P_A(B)$. On a $P_B(A)=\frac{0{,}18}{0{,}32}=\frac{9}{16}=0{,}5625$.
- [ ] $P(B)=0{,}8$.
  > Faux : $0{,}6+0{,}2$ additionne des probabilités conditionnelles sans les pondérer par $P(A)$ et $P(\overline{A})$.
