---
id: loi-uniforme-discrete
titre: "Loi uniforme discrète"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-aleatoires-finies]]"]
ouvre_sur: []
voir_aussi: ["[[equiprobabilite]]", "[[loi-uniforme-continue]]", "[[esperance]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un ensemble fini non vide de réels. Une variable aléatoire $X$ suit la **loi uniforme sur $E$**, noté $X\sim\mathcal{U}(E)$, si $X(\Omega)=E$ et
$$
P(X=x)=\frac{1}{\operatorname{card}(E)}\quad\text{pour tout }x\in E.
$$

## Énoncé

Si $X\sim\mathcal{U}(\llbracket 1,n\rrbracket)$ avec $n\in\mathbb{N}^*$ :
$$
E(X)=\frac{n+1}{2},\qquad V(X)=\frac{n^2-1}{12}.
$$
Preuve : $E(X)=\frac1n\sum_{k=1}^n k=\frac{n+1}{2}$ ; $E(X^2)=\frac1n\sum_{k=1}^nk^2=\frac{(n+1)(2n+1)}{6}$, puis König-Huygens : $\frac{(n+1)(2n+1)}{6}-\frac{(n+1)^2}{4}=\frac{(n+1)(n-1)}{12}$.

Si $X\sim\mathcal{U}(\llbracket a,b\rrbracket)$ avec $a\leq b$ entiers, alors $X-a+1\sim\mathcal{U}(\llbracket 1,n\rrbracket)$ avec $n=b-a+1$, d'où $E(X)=\frac{a+b}{2}$ et $V(X)=\frac{(b-a+1)^2-1}{12}$.

## Exemples et contre-exemples

- Dé équilibré : $E(X)=\frac72$ et $V(X)=\frac{35}{12}$.
- Si $X\sim\mathcal{U}(\llbracket 1,n\rrbracket)$, $2X$ suit la loi uniforme sur $\{2,4,\dots,2n\}$, mais la somme de deux variables indépendantes de loi $\mathcal{U}(\llbracket 1,6\rrbracket)$ n'est **pas** uniforme sur $\llbracket 2,12\rrbracket$.

## Erreurs classiques

- Utiliser $V(X)=\frac{(b-a)^2}{12}$ (formule de la loi uniforme continue) pour la loi discrète sur $\llbracket a,b\rrbracket$.
- Prendre $n=b-a$ au lieu de $b-a+1$ valeurs.
- Croire qu'une somme de variables uniformes indépendantes reste uniforme ; l'image par une application injective (par exemple $x\mapsto ax+b$ avec $a\neq 0$) conserve l'uniformité, une application quelconque non ($X^2$ pour $X$ uniforme sur $\{-1,0,1\}$).

## À l'oral

Leçon 03. La simulation d'une loi uniforme discrète (`randint` en Python, `ALEA.ENTRE.BORNES` au tableur) sert de base aux activités de simulation au lycée (voir [[simulation-aleatoire]]).
