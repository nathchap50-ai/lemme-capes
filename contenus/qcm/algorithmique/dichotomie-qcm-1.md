---
id: dichotomie-qcm-1
notions: [dichotomie]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On applique la dichotomie sur $[0, 1]$. Combien d'étapes faut-il au minimum pour obtenir un encadrement d'amplitude inférieure ou égale à $10^{-2}$ ?

## Choix
- [x] 7
  > Il faut $\frac{1}{2^n} \leq 10^{-2}$, soit $2^n \geq 100$ : $2^6 = 64$ et $2^7 = 128$.
- [ ] 6
  > $\frac{1}{64} \approx 0{,}0156 > 0{,}01$.
- [ ] 100
  > L'amplitude est divisée par 2 à chaque étape, pas diminuée de $10^{-2}$.
- [ ] 2
  > On confond le nombre de décimales et le nombre d'étapes : chaque étape ne gagne qu'un chiffre binaire.
