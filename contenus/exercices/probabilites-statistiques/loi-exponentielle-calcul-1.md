---
id: loi-exponentielle-calcul-1
type: calcul
titre: "Médiane d'une loi exponentielle"
notions: [loi-exponentielle]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [exponentielle-parametre-moyenne]
reponse: '\frac{\ln 2}{\lambda}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\lambda>0$ et $X\sim\mathcal{E}(\lambda)$. Détermine le réel $m$ tel que $P(X\leq m)=\frac12$, puis compare-le à $E(X)$. Application numérique : la demi-vie d'un noyau radioactif est de $30$ ans ; que vaut $\lambda$ ?

## Indices
1. Pour $x\geq 0$, $P(X\leq x)=1-e^{-\lambda x}$.
2. Résous $e^{-\lambda m}=\frac12$.
3. $\ln 2<1$.

## Étape clé
Résoudre $1-e^{-\lambda m}=\frac12$ en passant au logarithme.

## Corrigé
La fonction $x\mapsto 1-e^{-\lambda x}$ est continue et strictement croissante sur $[0,+\infty[$, de $0$ à $1$ : l'équation a une unique solution, et $m>0$. On a
$$
1-e^{-\lambda m}=\frac12\iff e^{-\lambda m}=\frac12\iff m=\frac{\ln 2}{\lambda}.
$$
Comme $\ln 2\approx 0{,}693<1$, $m<\frac1\lambda=E(X)$ : la médiane est inférieure à la moyenne, car la loi a une longue traîne vers la droite.

Application : la demi-vie est la médiane de la durée de vie, donc $\frac{\ln 2}{\lambda}=30$ et $\lambda=\frac{\ln 2}{30}\approx 0{,}0231$ par an.

## Erreurs fréquentes
- Confondre médiane et moyenne et poser $\frac1\lambda=30$.
