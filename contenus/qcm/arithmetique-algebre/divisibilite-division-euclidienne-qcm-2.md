---
id: divisibilite-division-euclidienne-qcm-2
notions: [divisibilite-division-euclidienne]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [divise-produit-donc-un-facteur]
origine: lemme
relecture: a-relire
---

## Question
Parmi ces affirmations, lesquelles sont vraies pour **tous** $a, b, c \in \mathbb{Z}$ ?

## Choix
- [x] Si $a \mid b$ et $b \mid c$, alors $a \mid c$.
  > Juste : $b = ka$ et $c = \ell b$ donnent $c = (\ell k) a$.
- [ ] Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.
  > Faux : $6 \mid 4 \times 3$, mais $6 \nmid 4$ et $6 \nmid 3$. C'est vrai seulement si $a$ est premier (lemme d'Euclide).
- [x] Si $a \mid b$ et $a \mid c$, alors $a \mid 2b - 3c$.
  > Juste : $a$ divise toute combinaison $ub + vc$ à coefficients entiers.
- [ ] Si $a \mid b$ et $b \mid a$, alors $a = b$.
  > Faux : $2 \mid -2$ et $-2 \mid 2$. On obtient seulement $|a| = |b|$.
