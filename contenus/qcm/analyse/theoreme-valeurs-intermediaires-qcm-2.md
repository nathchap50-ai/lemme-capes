---
id: theoreme-valeurs-intermediaires-qcm-2
notions: [theoreme-valeurs-intermediaires]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [tvi-hors-intervalle, valeurs-intermediaires-donc-continue]
origine: lemme
relecture: a-relire
---

## Question
Dans chaque cas, la fonction prend une valeur négative et une valeur positive. Pour quelles fonctions peut-on conclure, par le théorème des valeurs intermédiaires, qu'elle s'annule ?

## Choix
- [ ] $f : x \mapsto \dfrac{1}{x}$ sur $\mathbb{R}^*$, avec $f(-1) = -1$ et $f(1) = 1$.
  > Non : $\mathbb{R}^*$ n'est pas un intervalle. D'ailleurs $\frac1x$ ne s'annule jamais.
- [x] $g : x \mapsto x^3 - 3x + 1$ sur $[0,1]$, avec $g(0) = 1$ et $g(1) = -1$.
  > Oui : $g$ est polynomiale donc continue sur l'intervalle $[0,1]$, et $0$ est compris entre $g(1)$ et $g(0)$.
- [ ] $h$ définie sur $[0,2]$ par $h(x) = x - 1$ si $x \neq 1$ et $h(1) = 5$.
  > Non : $h$ n'est pas continue en $1$, donc le théorème ne s'applique pas. Ici, en fait, $h$ ne s'annule pas : la seule candidate serait $x = 1$, où $h$ vaut $5$.
- [x] $k : x \mapsto \ln x - 1$ sur $[1, e^2]$, avec $k(1) = -1$ et $k(e^2) = 1$.
  > Oui : $k$ est continue sur l'intervalle $[1,e^2]$ ; elle s'annule (en $x = e$).
