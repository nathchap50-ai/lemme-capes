---
id: probabilites-conditionnelles-qcm-1
notions: [probabilites-conditionnelles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [conditionnement-inverse, conditionnelle-et-intersection]
origine: lemme
relecture: a-relire
---

## Question
Un lycée compte $200$ élèves de seconde, dont $120$ filles. Parmi les filles, $45$ étudient le latin ; parmi les garçons, $30$. On choisit un élève au hasard. Quelle est la probabilité qu'il étudie le latin sachant que c'est une fille ?

## Choix
- [x] $\frac{3}{8}$
  > Juste : $P_F(L)=\frac{P(L\cap F)}{P(F)}=\frac{45/200}{120/200}=\frac{45}{120}=\frac38$. Parmi les filles, on regarde la proportion de latinistes.
- [ ] $\frac{3}{5}$
  > Faux : c'est $P_L(F)=\frac{45}{75}$, la proportion de filles parmi les latinistes. Le conditionnement est inversé.
- [ ] $\frac{9}{40}$
  > Faux : c'est $P(F\cap L)=\frac{45}{200}$, la proportion d'élèves qui sont des filles latinistes, rapportée à tous les élèves.
- [ ] $\frac{3}{8}\times\frac{3}{5}$
  > Faux : ce produit ne correspond à aucune probabilité utile ici.
