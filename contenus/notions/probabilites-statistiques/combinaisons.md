---
id: combinaisons
titre: "Combinaisons et coefficients binomiaux"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[listes-arrangements]]"]
ouvre_sur: ["[[formule-du-binome]]", "[[loi-binomiale]]"]
voir_aussi: ["[[equiprobabilite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un ensemble fini de cardinal $n\in\mathbb{N}$ et $k\in\mathbb{N}$. Une **combinaison** de $k$ éléments de $E$ est une partie de $E$ à $k$ éléments (l'ordre ne compte pas, pas de répétition). Leur nombre est noté $\binom{n}{k}$ (« $k$ parmi $n$ ») ; $\binom{n}{k}=0$ si $k>n$.

## Énoncé

Pour $n\in\mathbb{N}$ et $0\leq k\leq n$ :

1. $\displaystyle\binom{n}{k}=\frac{n!}{k!\,(n-k)!}=\frac{A_n^k}{k!}$ : chaque partie à $k$ éléments correspond à exactement $k!$ arrangements (voir [[listes-arrangements]]).
2. Symétrie : $\binom{n}{k}=\binom{n}{n-k}$ (passage au complémentaire).
3. Relation de Pascal : pour $n\geq 1$ et $1\leq k\leq n-1$, $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ (on distingue les parties contenant un élément fixé de celles qui ne le contiennent pas).
4. $\displaystyle\sum_{k=0}^{n}\binom{n}{k}=2^n=\operatorname{card}(\mathcal{P}(E))$, et pour $1\leq k\leq n$, $k\binom{n}{k}=n\binom{n-1}{k-1}$.

## Exemples et contre-exemples

- Mains de 5 cartes dans un jeu de 32 : $\binom{32}{5}=201\,376$.
- Chemins sur un quadrillage de $(0,0)$ à $(p,q)$ par pas unitaires vers la droite ou vers le haut : $\binom{p+q}{p}$ (choisir les positions des $p$ pas horizontaux parmi $p+q$).
- Nombre d'anagrammes de MISSISSIPPI : $\frac{11!}{1!\,4!\,4!\,2!}=34\,650$ ; ce n'est pas $\binom{11}{4}$.

## Erreurs classiques

- Utiliser $\binom{n}{k}$ quand l'ordre compte, ou $A_n^k$ quand il ne compte pas.
- Compter les parties à $k$ éléments contenant au moins un élément d'une partie $B$ (de cardinal $b$) en choisissant d'abord un élément de $B$, puis $k-1$ autres : $b\binom{n-1}{k-1}$ compte plusieurs fois les parties qui contiennent plusieurs éléments de $B$. Passer par le complémentaire : $\binom{n}{k}-\binom{n-b}{k}$.
- Appliquer la relation de Pascal hors de son domaine ($k=0$ ou $k=n$) sans la convention $\binom{n-1}{-1}=0$.

## À l'oral

Leçon 01 (dénombrements) et leçon 03 (loi binomiale). En terminale (spécialité), $\binom{n}{k}$ est défini comme nombre de parties à $k$ éléments et interprété comme nombre de chemins réalisant $k$ succès dans l'arbre d'un schéma de Bernoulli.
