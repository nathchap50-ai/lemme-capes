---
id: lemme-de-gauss-qcm-1
notions: [lemme-de-gauss]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [gauss-sans-premiers-entre-eux, critere-produit-non-premiers]
origine: lemme
relecture: a-relire
---

## Question
Soit $n \in \mathbb{Z}$. Quelles déductions sont correctes ?

## Choix
- [x] $15 \mid 4n$, donc $15 \mid n$.
  > Juste : $\operatorname{pgcd}(15, 4) = 1$, le lemme de Gauss s'applique.
- [ ] $6 \mid 9n$, donc $6 \mid n$.
  > Faux : $\operatorname{pgcd}(6, 9) = 3$. Contre-exemple $n = 2$ : $6 \mid 18$ mais $6 \nmid 2$.
- [x] $3 \mid n$ et $5 \mid n$, donc $15 \mid n$.
  > Juste : $3$ et $5$ sont premiers entre eux.
- [ ] $4 \mid n$ et $6 \mid n$, donc $24 \mid n$.
  > Faux : $n = 12$. On peut seulement conclure $\operatorname{ppcm}(4, 6) = 12 \mid n$.
