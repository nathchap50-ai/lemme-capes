---
id: loi-exponentielle-calcul-1
type: calcul
titre: "Médiane d'une loi exponentielle, puis simulation par inversion"
notions: [loi-exponentielle]
utilise: [loi-uniforme-continue, simulation-aleatoire]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [exponentielle-parametre-moyenne]
reponse: '\frac{\ln 2}{\lambda}\text{ ; }-\frac{\ln(1-U)}{\lambda}\sim\mathcal{E}(\lambda)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\lambda>0$ et $X\sim\mathcal{E}(\lambda)$.

1. Détermine le réel $m$ tel que $P(X\leq m)=\frac12$, puis compare-le à $E(X)$. Application numérique : la demi-vie d'un noyau radioactif est de $30$ ans ; que vaut $\lambda$ ?
2. Soit $U\sim\mathcal{U}([0,1])$. Démontre que $Z=-\frac{1}{\lambda}\ln(1-U)$ suit la loi $\mathcal{E}(\lambda)$. En Python, `random()` renvoie un flottant de $[0,1[$ : pourquoi écrire `-log(1 - random()) / lam` plutôt que `-log(random()) / lam` ?

## Indices
1. Pour $x\geq 0$, $P(X\leq x)=1-e^{-\lambda x}$.
2. Résous $e^{-\lambda m}=\frac12$.
3. $\ln 2<1$.
4. Pour la question 2, calcule $P(Z\leq x)$ pour $x\geq 0$ en isolant $U$.

## Étape clé
Résoudre $1-e^{-\lambda m}=\frac12$ en passant au logarithme.

## Corrigé
**1.** La fonction $x\mapsto 1-e^{-\lambda x}$ est continue et strictement croissante sur $[0,+\infty[$, de $0$ à $1$ : l'équation a une unique solution, et $m>0$. On a
$$
1-e^{-\lambda m}=\frac12\iff e^{-\lambda m}=\frac12\iff m=\frac{\ln 2}{\lambda}.
$$
Comme $\ln 2\approx 0{,}693<1$, $m<\frac1\lambda=E(X)$ : la médiane est inférieure à la moyenne, car la loi a une longue traîne vers la droite.

Application : la demi-vie est la médiane de la durée de vie, donc $\frac{\ln 2}{\lambda}=30$ et $\lambda=\frac{\ln 2}{30}\approx 0{,}0231$ par an.

**2.** $P(U=1)=0$, donc $Z$ est presque sûrement bien définie, et $Z\geq 0$. Pour $x\geq 0$, la fonction $u\mapsto-\frac1\lambda\ln(1-u)$ étant strictement croissante sur $[0,1[$,
$$
P(Z\leq x)=P\left(1-U\geq e^{-\lambda x}\right)=P\left(U\leq 1-e^{-\lambda x}\right)=1-e^{-\lambda x},
$$
et $P(Z\leq x)=0$ pour $x<0$ : c'est la fonction de répartition de $\mathcal{E}(\lambda)$. C'est la **méthode d'inversion** : $x\mapsto-\frac1\lambda\ln(1-x)$ est la réciproque de $F_X$ sur $[0,+\infty[$.

Comme $1-U$ suit aussi $\mathcal{U}([0,1])$, $-\frac1\lambda\ln U$ convient en théorie. Mais `random()` peut renvoyer exactement $0$, et `log(0)` provoque une erreur, alors que `1 - random()` est dans $]0,1]$ : la première écriture est sûre.

## Erreurs fréquentes
- Confondre médiane et moyenne et poser $\frac1\lambda=30$.
