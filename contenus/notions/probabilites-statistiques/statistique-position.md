---
id: statistique-position
titre: "Statistique à une variable : moyenne, médiane, quartiles"
domaine: probabilites-statistiques
programmes: [licence, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[statistique-dispersion]]", "[[representations-donnees]]"]
voir_aussi: ["[[esperance]]", "[[tableur]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit une série statistique de valeurs $x_1,\dots,x_p$ d'effectifs $n_1,\dots,n_p$, d'effectif total $N=\sum n_i$ et de fréquences $f_i=\frac{n_i}{N}$.

- **Moyenne** : $\bar x=\dfrac1N\sum_{i=1}^pn_ix_i=\sum_{i=1}^pf_ix_i$.
- **Médiane** : on range les $N$ données (répétées selon leurs effectifs) dans l'ordre croissant, $y_1\leq\dots\leq y_N$. Si $N$ est impair, $\operatorname{Me}=y_{(N+1)/2}$ ; si $N$ est pair, on prend usuellement $\operatorname{Me}=\frac{y_{N/2}+y_{N/2+1}}{2}$. Au moins la moitié des données sont inférieures ou égales à $\operatorname{Me}$, et au moins la moitié supérieures ou égales.
- **Quartiles** (convention du lycée) : $Q_1$ est la plus petite donnée $y_k$ telle qu'au moins 25 % des données soient inférieures ou égales à $y_k$, soit $Q_1=y_{\lceil N/4\rceil}$ ; de même $Q_3=y_{\lceil 3N/4\rceil}$. D'autres conventions existent (logiciels, tableurs) : il faut préciser celle utilisée.

## Énoncé

1. **Linéarité de la moyenne.** Si $y_i=ax_i+b$, alors $\bar y=a\bar x+b$. La moyenne d'une réunion de deux séries d'effectifs $N_1,N_2$ et de moyennes $\bar x_1,\bar x_2$ vaut $\frac{N_1\bar x_1+N_2\bar x_2}{N_1+N_2}$.
2. $\sum_{i=1}^pn_i(x_i-\bar x)=0$, et $\bar x$ est l'unique réel minimisant $t\mapsto\sum n_i(x_i-t)^2$.
3. Toute médiane minimise $t\mapsto\sum n_i|x_i-t|$.
4. La médiane est peu sensible aux valeurs extrêmes, contrairement à la moyenne.

## Exemples et contre-exemples

- Série $2,3,3,5,7,8,30$ ($N=7$) : $\bar x=\frac{58}{7}\approx 8{,}3$, $\operatorname{Me}=5$, $Q_1=y_2=3$, $Q_3=y_6=8$. La valeur $30$ tire la moyenne vers le haut.
- La moyenne de deux moyennes n'est pas la moyenne globale si les effectifs diffèrent : classes de 10 élèves (moyenne $12$) et 30 élèves (moyenne $8$) donnent $\frac{120+240}{40}=9$, pas $10$.

## Erreurs classiques

- Prendre la médiane sans avoir ordonné les données, ou la donnée « du milieu » du tableau des valeurs distinctes sans tenir compte des effectifs.
- Calculer la moyenne des moyennes de sous-groupes d'effectifs différents.
- Croire que $Q_1$ et $Q_3$ sont les médianes des deux demi-séries : cela peut différer de la convention du lycée.

## À l'oral

Leçon 05 (statistique à une ou deux variables). Moyenne et médiane sont vues au cycle 4, les quartiles en seconde ; l'analogie avec l'[[esperance]] est un fil possible de la leçon.
