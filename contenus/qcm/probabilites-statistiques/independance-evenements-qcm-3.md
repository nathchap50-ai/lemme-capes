---
id: independance-evenements-qcm-3
notions: [independance-evenements]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [incompatibles-et-independants]
origine: lemme
relecture: a-relire
---

## Question
On lance un dé équilibré. Soient $A=\{1,2,3,4\}$ et $B=\{2,4,6\}$. Que peut-on dire ?

## Choix
- [x] $A$ et $B$ sont indépendants.
  > Juste : $P(A\cap B)=P(\{2,4\})=\frac13$ et $P(A)P(B)=\frac23\times\frac12=\frac13$.
- [ ] $A$ et $B$ ne sont pas indépendants, car ils ont des issues communes.
  > Faux : avoir des issues communes signifie ne pas être incompatibles ; cela ne dit rien de l'indépendance, qui se vérifie par le calcul.
- [ ] $A$ et $B$ ne sont pas indépendants, car la réalisation de $A$ influence physiquement celle de $B$.
  > Faux : il n'y a qu'un lancer, et l'indépendance est une propriété numérique de la probabilité, pas une absence de lien « physique ».
- [ ] On ne peut pas conclure sans connaître $P_A(B)$.
  > Faux : $P(A)$, $P(B)$ et $P(A\cap B)$ suffisent ; d'ailleurs $P_A(B)=\frac{1/3}{2/3}=\frac12=P(B)$.
