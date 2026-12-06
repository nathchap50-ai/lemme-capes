---
id: combinaisons-qcm-3
notions: [combinaisons]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [au-moins-un-compte-double]
origine: lemme
relecture: a-relire
---

## Question
Un club compte $10$ filles et $8$ garçons. Combien de groupes de $5$ membres contiennent au moins une fille ?

## Choix
- [ ] $10\times\binom{17}{4}=23\,800$
  > Faux : on choisit « la » fille puis $4$ autres membres, mais un groupe qui contient plusieurs filles est obtenu plusieurs fois. Le résultat dépasse même le nombre total de groupes, $\binom{18}{5}=8568$.
- [x] $\binom{18}{5}-\binom{8}{5}=8512$
  > Juste : on retire du nombre total de groupes ($8568$) ceux qui ne contiennent aucune fille, c'est-à-dire formés de $5$ garçons ($\binom85=56$).
- [ ] $\binom{10}{1}\binom{8}{4}=700$
  > Faux : c'est le nombre de groupes qui contiennent **exactement** une fille.
- [ ] $\binom{18}{5}=8568$
  > Faux : c'est le nombre total de groupes, y compris les $56$ groupes sans fille.
