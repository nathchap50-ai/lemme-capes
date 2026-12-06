---
id: listes-arrangements
titre: "Listes, arrangements et permutations"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[cardinal-ensemble-fini]]"]
ouvre_sur: ["[[combinaisons]]"]
voir_aussi: ["[[groupe-symetrique]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un ensemble fini de cardinal $n\geq 1$ et $p\in\mathbb{N}^*$.

- Une **$p$-liste** (ou $p$-uplet) d'éléments de $E$ est un élément $(x_1,\dots,x_p)$ de $E^p$ : l'ordre compte, les répétitions sont permises.
- Un **arrangement** de $p$ éléments de $E$ est une $p$-liste d'éléments **deux à deux distincts**.
- Une **permutation** de $E$ est une bijection de $E$ sur $E$ ; elle s'identifie à un arrangement des $n$ éléments de $E$.

## Énoncé

1. Le nombre de $p$-listes d'éléments de $E$ est $n^p$. De façon équivalente, si $\operatorname{card}(F)=p$, il y a $n^p$ applications de $F$ dans $E$.
2. Le nombre d'arrangements de $p$ éléments de $E$ est
   $$
   A_n^p=n(n-1)\cdots(n-p+1)=\frac{n!}{(n-p)!}\quad\text{si } p\leq n,
   $$
   et $0$ si $p>n$. C'est aussi le nombre d'injections d'un ensemble à $p$ éléments dans $E$.
3. Le nombre de permutations de $E$ est $n!$ (avec $0!=1$).

Preuve : récurrence sur $p$, ou principe multiplicatif (choix successifs, le nombre de choix à chaque étape ne dépendant pas des choix précédents).

## Exemples et contre-exemples

- Codes à 4 chiffres : $10^4$ ; codes à 4 chiffres distincts : $A_{10}^4=10\times 9\times 8\times 7=5040$.
- Podiums (or, argent, bronze) parmi 8 coureurs : $A_8^3=336$. Si l'on ne retient que l'ensemble des trois médaillés, on obtient $\binom{8}{3}=56=336/3!$ (voir [[combinaisons]]).

## Erreurs classiques

- Confondre tirage avec remise ($n^p$) et tirage sans remise ($A_n^p$).
- Appliquer le principe multiplicatif sans contrôler le nombre de choix à chaque étape (par exemple « nombres de 3 chiffres distincts » : le premier chiffre ne peut pas être $0$, d'où $9\times 9\times 8=648$ et non $10\times 9\times 8$).
- Compter des listes là où l'ordre n'a pas de sens dans la situation, puis oublier de diviser par $p!$.

## À l'oral

Leçon 01 (dénombrements). Au lycée, la notation $A_n^p$ n'est pas exigible : on parle de $k$-uplets d'éléments distincts et de permutations, avec l'arbre de choix comme support.
