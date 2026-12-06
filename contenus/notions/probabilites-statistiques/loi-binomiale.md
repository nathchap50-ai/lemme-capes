---
id: loi-binomiale
titre: "Loi de Bernoulli et loi binomiale"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-aleatoires-finies]]", "[[independance-evenements]]", "[[combinaisons]]"]
ouvre_sur: ["[[loi-geometrique]]", "[[echantillonnage]]"]
voir_aussi: ["[[variables-independantes]]", "[[formule-du-binome]]", "[[arbres-ponderes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $p\in[0,1]$ et $n\in\mathbb{N}^*$.

- Une **épreuve de Bernoulli** de paramètre $p$ est une expérience à deux issues, « succès » de probabilité $p$ et « échec » de probabilité $1-p$. Une variable $X$ suit la **loi de Bernoulli** $\mathcal{B}(p)$ si $X(\Omega)\subset\{0,1\}$ et $P(X=1)=p$, $P(X=0)=1-p$.
- Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli de même paramètre $p$, **mutuellement indépendantes**.
- $X$ suit la **loi binomiale** $\mathcal{B}(n,p)$ si $X(\Omega)\subset\llbracket 0,n\rrbracket$ et, pour tout $k\in\llbracket 0,n\rrbracket$,
  $$
  P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}.
  $$

## Énoncé

1. Le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$ suit la loi $\mathcal{B}(n,p)$ : un résultat comportant exactement $k$ succès a probabilité $p^k(1-p)^{n-k}$ par indépendance, et il y en a $\binom{n}{k}$.
2. Si $X\sim\mathcal{B}(p)$ : $E(X)=p$ et $V(X)=p(1-p)$.
3. Si $X\sim\mathcal{B}(n,p)$ : $E(X)=np$ et $V(X)=np(1-p)$ (écrire $X$ comme somme de $n$ variables de Bernoulli indépendantes, voir [[variables-independantes]]).
4. La somme des probabilités vaut $(p+1-p)^n=1$ par la [[formule-du-binome|formule du binôme]].

## Exemples et contre-exemples

- 10 lancers d'une pièce équilibrée : $P(X=5)=\binom{10}{5}2^{-10}=\frac{252}{1024}\approx 0{,}246$, $E(X)=5$, $V(X)=2{,}5$.
- Tirages **sans remise** de 5 boules dans une urne de 10 rouges et 10 noires : le nombre de rouges ne suit pas une loi binomiale, car les tirages ne sont pas indépendants (c'est une loi hypergéométrique). Par exemple $P(X=5)=\binom{10}{5}/\binom{20}{5}=\frac{252}{15\,504}\approx 0{,}016\neq\binom{5}{5}2^{-5}\approx 0{,}031$.

## Erreurs classiques

- Confondre épreuve de Bernoulli, loi de Bernoulli et loi binomiale.
- Annoncer une loi binomiale sans justifier les trois conditions : $n$ épreuves identiques, indépendantes, de même probabilité de succès $p$ (remarque du jury bac+3 2026).
- Calculer $P(X\geq 1)$ par une somme de $n$ termes au lieu de $1-(1-p)^n$.
- Écrire $V(X)=np$ ou $\sigma(X)=np(1-p)$.

## À l'oral

Leçon 03 ; au cœur de la leçon 01 (lien coefficients binomiaux et chemins d'un arbre). En terminale (spécialité), la loi binomiale est construite à partir de l'arbre du schéma de Bernoulli ; l'espérance $np$ est justifiée par la linéarité.
