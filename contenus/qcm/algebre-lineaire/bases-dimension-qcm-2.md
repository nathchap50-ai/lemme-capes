---
id: bases-dimension-qcm-2
notions: [bases-dimension]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [n-vecteurs-donc-base]
origine: lemme
relecture: a-relire
---

## Question
On considère dans $\mathbb{R}_2[X]$ la famille $(1+X,\ X+X^2,\ 1+X^2)$. Quelle justification est correcte ?

## Choix
- [x] C'est une base, car elle est libre et compte $3=\dim\mathbb{R}_2[X]$ éléments.
  > Juste : si $a(1+X)+b(X+X^2)+c(1+X^2)=0$, alors $a+c=a+b=b+c=0$, d'où $a=b=c=0$. Libre et de bon cardinal : c'est une base.
- [ ] Ce n'est pas une base, car elle ne contient pas de polynôme constant.
  > Faux : une base de $\mathbb{R}_2[X]$ n'a pas à contenir de constante ; ici $1=\frac12\big((1+X)-(X+X^2)+(1+X^2)\big)$.
- [ ] Elle est libre, mais il reste à montrer qu'elle engendre $\mathbb{R}_2[X]$ pour conclure.
  > Faux : en dimension $3$, une famille libre de $3$ vecteurs est automatiquement génératrice.
- [ ] C'est une base, car ses polynômes sont de degrés deux à deux distincts.
  > Faux : $X+X^2$ et $1+X^2$ sont tous deux de degré $2$ ; le critère des degrés distincts ne s'applique pas.
