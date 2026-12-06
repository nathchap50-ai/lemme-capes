---
id: formule-de-bayes-qcm-1
notions: [formule-de-bayes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [oubli-taux-de-base, conditionnement-inverse]
origine: lemme
relecture: a-relire
---

## Question
Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $2\,\%$ des non-malades. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ?

## Choix
- [ ] $0{,}99$
  > Faux : c'est $P_M(T)$, la probabilité d'un test positif sachant qu'on est malade. On cherche $P_T(M)$.
- [x] $\frac13$
  > Juste : $P_T(M)=\frac{P(M)P_M(T)}{P(T)}=\frac{0{,}0099}{0{,}0099+0{,}0198}=\frac13$. Les faux positifs sont deux fois plus nombreux que les vrais positifs.
- [ ] $0{,}98$
  > Faux : c'est $1-0{,}02$, la probabilité d'un test négatif chez un non-malade.
- [ ] $0{,}0099$
  > Faux : c'est $P(M\cap T)$, non divisée par $P(T)$.
