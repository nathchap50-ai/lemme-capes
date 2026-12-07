---
id: equiprobabilite-qcm-2
notions: [equiprobabilite]
geste: appliquer
difficulte: 2
duree: 3
confusions: [denombrements-univers-differents, avec-ou-sans-remise]
origine: lemme
relecture: a-relire
---

## Question
Une urne contient $4$ boules rouges et $6$ boules noires. On tire simultanément $3$ boules au hasard. Quelle est la probabilité d'obtenir exactement $2$ boules rouges ?

## Choix
- [x] $\frac{3}{10}$
  > Juste : $\frac{\binom42\binom61}{\binom{10}{3}}=\frac{6\times 6}{120}=\frac{36}{120}=\frac{3}{10}$, les $\binom{10}{3}$ tirages étant équiprobables.
- [ ] $\frac{1}{20}$
  > Faux : c'est $\frac{36}{720}$ ; le numérateur compte des parties (sans ordre) et le dénominateur $A_{10}^3=720$ des listes ordonnées.
- [ ] $\frac{36}{125}$
  > Faux : c'est $3\times\left(\frac{4}{10}\right)^2\times\frac{6}{10}$, valable pour trois tirages **avec** remise (loi binomiale). Ici les tirages sont sans remise.
- [ ] $\frac{2}{3}$
  > Faux : on a compté « $2$ rouges sur $3$ boules ». Le nombre de boules rouges tirées n'est pas une issue équiprobable.
