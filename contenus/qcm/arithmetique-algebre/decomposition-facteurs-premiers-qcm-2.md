---
id: decomposition-facteurs-premiers-qcm-2
notions: [decomposition-facteurs-premiers, pgcd-ppcm]
geste: appliquer
difficulte: 2
duree: 3
confusions: [pgcd-exposants-max]
origine: lemme
relecture: a-relire
---

## Question
Soit $a = 2^3 \times 3^2 \times 7$ et $b = 2^2 \times 3^4 \times 5$. Quelles égalités sont justes ?

## Choix
- [x] $\operatorname{pgcd}(a, b) = 2^2 \times 3^2 = 36$
  > Juste : plus petits exposants ; $5$ et $7$ n'apparaissent que dans un des deux nombres (exposant $0$ dans l'autre).
- [ ] $\operatorname{pgcd}(a, b) = 2^3 \times 3^4 = 648$
  > Faux : ce sont les plus grands exposants ; $648$ ne divise pas $a = 504$.
- [x] $\operatorname{ppcm}(a, b) = 2^3 \times 3^4 \times 5 \times 7$
  > Juste : plus grands exposants, pour tous les premiers présents ; cela fait $22\,680$.
- [ ] $\operatorname{ppcm}(a, b) = 2^3 \times 3^4$
  > Faux : un multiple de $a$ doit contenir le facteur $7$, un multiple de $b$ le facteur $5$.
