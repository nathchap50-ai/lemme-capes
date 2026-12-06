---
id: produit-scalaire-abstrait-qcm-1
notions: [produit-scalaire-abstrait]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [forme-bilineaire-non-positive, produit-scalaire-caractere-defini-oublie]
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces applications $\varphi(x,y)$, pour $x=(x_1,x_2)$ et $y=(y_1,y_2)$ dans $\mathbb{R}^2$, sont des produits scalaires ?

## Choix
- [x] $\varphi(x,y)=2x_1y_1+x_1y_2+x_2y_1+x_2y_2$
  > Juste : bilinéaire, symétrique, et $\varphi(x,x)=x_1^2+(x_1+x_2)^2$ est positif, nul seulement si $x_1=0$ et $x_1+x_2=0$, donc si $x=0$.
- [ ] $\varphi(x,y)=x_1y_1-x_2y_2$
  > Faux : pas positive, $\varphi((0,1),(0,1))=-1$.
- [ ] $\varphi(x,y)=x_1y_1$
  > Faux : positive mais pas définie, $\varphi((0,1),(0,1))=0$.
- [ ] $\varphi(x,y)=x_1y_2$
  > Faux : elle n'est pas symétrique, $\varphi((1,0),(0,1))=1$ mais $\varphi((0,1),(1,0))=0$.
