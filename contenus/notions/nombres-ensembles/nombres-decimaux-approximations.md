---
id: nombres-decimaux-approximations
titre: "Nombres décimaux et valeurs approchées"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[propriete-archimede-partie-entiere]]"]
ouvre_sur: []
voir_aussi: ["[[fractions-et-rationnels]]", "[[densite-dans-r]]", "[[series-reference]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **nombre décimal** est un nombre de la forme $\frac{k}{10^n}$ avec $k \in \mathbb{Z}$ et $n \in \mathbb{N}$. Leur ensemble est noté $\mathbb{D}$ ; on a $\mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q}$, et $\mathbb{D}$ est stable par addition, soustraction et multiplication.

Soit $x \in \mathbb{R}$ et $n \in \mathbb{N}$. Les décimaux
$$
d_n = \frac{\lfloor 10^n x \rfloor}{10^n} \quad\text{et}\quad d_n + 10^{-n}
$$
encadrent $x$ : $d_n \leq x < d_n + 10^{-n}$. Ce sont les **valeurs approchées décimales** de $x$ à $10^{-n}$ près, par défaut et par excès (voir [[propriete-archimede-partie-entiere]]).

## Énoncé

1. Un rationnel écrit sous forme irréductible $\frac{p}{q}$ ($p \in \mathbb{Z}$, $q \in \mathbb{N}^*$) est décimal si et seulement si les seuls facteurs premiers de $q$ sont $2$ et $5$.
2. $(d_n)$ est croissante et converge vers $x$ ; en particulier $\mathbb{D}$ est dense dans $\mathbb{R}$ (voir [[densite-dans-r]]).
3. Un réel est rationnel si et seulement si son développement décimal est périodique à partir d'un certain rang.

Au collège, les décimaux sont introduits en sixième comme fractions décimales ; le lycée (seconde) demande de savoir qu'il existe des rationnels non décimaux, comme $\frac{1}{3}$.

## Exemples et contre-exemples

- $\frac{1}{3}$ n'est pas décimal : si $\frac{1}{3} = \frac{k}{10^n}$, alors $10^n = 3k$, donc $3$ divise $10^n = 2^n 5^n$, ce qui est impossible.
- $\frac{7}{40} = \frac{175}{1000} = 0{,}175$ est décimal ($40 = 2^3 \times 5$).
- La somme des inverses de trois entiers naturels non nuls distincts peut être décimale : $\frac{1}{2} + \frac{1}{4} + \frac{1}{5} = 0{,}95$ (vrai-faux n° 4, épreuve 1 bac+5 2026, dont l'assertion est donc fausse).
- $0{,}999\ldots = 1$ : la somme de la série $\sum_{k \geq 1} 9 \times 10^{-k}$ vaut $1$ (voir [[series-reference]]). Un décimal non nul a deux développements décimaux illimités.

## Erreurs classiques

- Confondre « décimal » et « qui s'écrit avec une virgule » : $\frac{1}{3} \approx 0{,}333$ n'est pas décimal ; le jury 2026 (bac+5) demande une définition précise.
- Appliquer le critère du point 1 à une fraction non irréductible : $\frac{3}{6}$ a un dénominateur divisible par $3$ et vaut pourtant $0{,}5$.
- Confondre valeur approchée à $10^{-n}$ près et arrondi, ou troncature et valeur par défaut pour un nombre négatif.

## À l'oral

Bac+5 : leçons 39 (résolution d'équations, valeurs approchées) et 43 (approche historique). Bac+3 : « valeurs approchées, nombres décimaux » est au programme des écrits.
