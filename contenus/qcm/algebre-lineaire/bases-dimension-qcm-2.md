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
On note $\mathcal{P}_2$ l'espace des fonctions polynomiales réelles de degré au plus $2$ (de dimension $3$). On y considère les fonctions $x\mapsto 1+x$, $x\mapsto x+x^2$, $x\mapsto 1+x^2$. Quelle justification est correcte ?

## Choix
- [x] C'est une base, car elle est libre et compte $3=\dim\mathcal{P}_2$ éléments.
  > Juste : si $a(1+x)+b(x+x^2)+c(1+x^2)=0$ pour tout $x$, l'identification des coefficients (liberté de $1,x,x^2$) donne $a+c=a+b=b+c=0$, d'où $a=b=c=0$. Libre et de bon cardinal : c'est une base.
- [ ] Ce n'est pas une base, car elle ne contient pas de fonction constante.
  > Faux : une base de $\mathcal{P}_2$ n'a pas à contenir de constante ; ici $1=\frac12\big((1+x)-(x+x^2)+(1+x^2)\big)$.
- [ ] Elle est libre, mais il reste à montrer qu'elle engendre $\mathcal{P}_2$ pour conclure.
  > Faux : en dimension $3$, une famille libre de $3$ vecteurs est automatiquement génératrice.
- [ ] C'est une base, car ses fonctions sont de degrés deux à deux distincts.
  > Faux : $x\mapsto x+x^2$ et $x\mapsto 1+x^2$ sont toutes deux de degré $2$ ; le critère des degrés distincts ne s'applique pas.
