---
id: criteres-divisibilite-qcm-3
notions: [criteres-divisibilite]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [critere-produit-non-premiers]
origine: lemme
relecture: a-relire
---

## Question
Pour montrer qu'un entier $n$ est divisible par $12$, il suffit de vérifier que :

## Choix
- [x] $n$ est divisible par $3$ et par $4$.
  > Juste : $3$ et $4$ sont premiers entre eux. À la main : si $n = 4k$ et $3 \mid n$, alors $3$ divise $4k$ et $3k$, donc leur différence $k$, et $12 \mid n$.
- [ ] $n$ est divisible par $2$ et par $6$.
  > Faux : $n = 6$ est divisible par $2$ et par $6$, pas par $12$.
- [ ] $n$ est divisible par $2$ et par $3$.
  > Faux : cela donne seulement $6 \mid n$ ; $n = 18$ en est un contre-exemple.
- [ ] la somme des chiffres de $n$ est divisible par $12$.
  > Faux : la somme des chiffres renseigne sur les restes modulo $3$ et $9$, pas modulo $4$. $48$ est divisible par $12$ et la somme de ses chiffres vaut $12$, mais $66$ a aussi une somme de chiffres égale à $12$ et $66 = 12 \times 5 + 6$.
