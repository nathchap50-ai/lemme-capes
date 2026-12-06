---
id: methode-euler-qcm-2
notions: [methode-euler]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [euler-mauvais-instant]
origine: lemme
relecture: a-relire
---

## Question
On applique la méthode d'Euler à $y' = t$, $y(0) = 0$, avec le pas $h = 0{,}5$. Quelle valeur approchée de $y(1)$ obtient-on ?

## Choix
- [x] $0{,}25$
  > $y_1 = 0 + 0{,}5 \times F(0, 0) = 0$, puis $y_2 = 0 + 0{,}5 \times F(0{,}5 ; 0) = 0{,}25$.
- [ ] $0{,}5$
  > C'est la valeur exacte $y(1) = \frac{1}{2}$, car $y(t) = \frac{t^2}{2}$.
- [ ] $0{,}75$
  > On a évalué $F$ en $t_{k+1}$ : $0{,}5 \times 0{,}5 + 0{,}5 \times 1$. Le schéma utilise $F(t_k, y_k)$.
- [ ] $0$
  > Le premier pas donne bien $0$, mais il en faut deux pour atteindre $t = 1$.
