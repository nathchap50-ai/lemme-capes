---
id: loi-grands-nombres-calcul-1
type: calcul
titre: "Nombre de lancers pour estimer la fréquence d'un six"
notions: [loi-grands-nombres]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [borne-prise-pour-valeur]
reponse: '27778'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance $n$ fois un dé équilibré et l'on note $F_n$ la fréquence d'apparition du $6$. À l'aide de l'inégalité de Bienaymé-Tchebychev, détermine le plus petit entier $n$ pour lequel cette inégalité garantit
$$
P\left(\left|F_n-\frac16\right|\geq 0{,}01\right)\leq 0{,}05.
$$

## Indices
1. $nF_n\sim\mathcal{B}\left(n,\frac16\right)$, donc $V(F_n)=\frac{p(1-p)}{n}$ avec $p=\frac16$.
2. La majoration vaut $\frac{5/36}{n\times 10^{-4}}$.
3. Résous $\frac{5/36}{n\times 10^{-4}}\leq 0{,}05$.

## Étape clé
Calculer $V(F_n)=\frac{5}{36n}$ en tenant compte du facteur $\frac{1}{n^2}$ : $V(F_n)=\frac{1}{n^2}V(nF_n)$.

## Corrigé
Le nombre de $6$ obtenus, $S_n=nF_n$, suit la loi $\mathcal{B}\left(n,\frac16\right)$ (lancers indépendants). Donc $E(F_n)=\frac16$ et $V(F_n)=\frac{1}{n^2}\cdot n\cdot\frac16\cdot\frac56=\frac{5}{36n}$. Par Bienaymé-Tchebychev,
$$
P\left(\left|F_n-\frac16\right|\geq 0{,}01\right)\leq\frac{5}{36n\times 10^{-4}}.
$$
Cette majoration est inférieure ou égale à $0{,}05$ si et seulement si $n\geq\frac{5}{36\times 10^{-4}\times 0{,}05}=\frac{10^6}{36}\approx 27\,777{,}8$. Le plus petit entier qui convient est $n=27\,778$.

Avec la majoration grossière $p(1-p)\leq\frac14$, on aurait trouvé $n\geq 50\,000$. Dans les deux cas, ces tailles sont des conditions suffisantes : des tailles plus petites conviennent en réalité.

## Erreurs fréquentes
- Oublier que $V(F_n)$ est divisée par $n$ (et non multipliée).
- Arrondir $27\,777{,}8$ à $27\,777$ : il faut l'entier supérieur.
