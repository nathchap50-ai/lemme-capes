---
id: systemes-differentiels-lineaires-qcm-2
notions: [systemes-differentiels-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 2
profils: [capes-ext-bac3-2027]
confusions: [changement-inconnue-sens-p]
origine: lemme
relecture: a-relire
---

## Question
Soit $A = PDP^{-1}$ avec $D$ diagonale et $P$ inversible, toutes deux constantes. Pour résoudre $X' = AX$, quel changement d'inconnue faut-il faire ?

## Choix
- [x] $Y = P^{-1}X$, et alors $Y' = DY$.
  > Juste : $Y' = P^{-1}X' = P^{-1}AX = P^{-1}APY = DY$.
- [ ] $Y = PX$, et alors $Y' = DY$.
  > Faux : on obtient $Y' = PAP^{-1}Y = P^2DP^{-2}Y$, qui n'est pas diagonal en général.
- [ ] $Y = P^{-1}XP$, et alors $Y' = DY$.
  > Faux : $X$ est une colonne, le produit $XP$ n'a pas de sens pour $n \geq 2$. C'est la formule de changement de base pour une matrice, pas pour un vecteur.
- [x] $X = PY$, et alors $Y' = DY$.
  > Juste : c'est la même relation que $Y = P^{-1}X$, écrite dans l'autre sens.
