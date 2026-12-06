---
id: somme-directe-qcm-3
notions: [somme-directe]
geste: rappeler
difficulte: 2
duree: 2
confusions: [supplementaire-unique, supplementaire-complementaire]
origine: lemme
relecture: a-relire
---

## Question
Soit $F$ un sous-espace d'un espace $E$ de dimension finie, avec $\{0_E\}\neq F\neq E$. Quelles affirmations sont vraies ?

## Choix
- [ ] Le complémentaire $E\setminus F$ est un supplémentaire de $F$.
  > Faux : $E\setminus F$ ne contient pas $0_E$, ce n'est pas un sous-espace.
- [x] $F$ admet une infinité de supplémentaires (pour $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$).
  > Juste : si $(g_1,\dots,g_q)$ est une base d'un supplémentaire $G$ et $f\in F$ est non nul, les sous-espaces $\operatorname{Vect}(g_1+tf,g_2,\dots,g_q)$, $t\in\mathbb{K}$, sont des supplémentaires de $F$ deux à deux distincts.
- [x] Tous les supplémentaires de $F$ ont la même dimension.
  > Juste : elle vaut $\dim E-\dim F$.
- [ ] Si $E=F\oplus G$ et $E=F\oplus H$, alors $G=H$.
  > Faux : dans $\mathbb{R}^2$, $\operatorname{Vect}\big((0,1)\big)$ et $\operatorname{Vect}\big((1,1)\big)$ sont deux supplémentaires de $\operatorname{Vect}\big((1,0)\big)$.
