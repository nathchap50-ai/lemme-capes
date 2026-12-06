---
id: esperance
titre: "Espérance"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-aleatoires-finies]]"]
ouvre_sur: ["[[variance-ecart-type]]", "[[variables-a-densite]]"]
voir_aussi: ["[[variables-discretes]]", "[[statistique-position]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $X$ une variable aléatoire réelle sur un espace probabilisé fini $(\Omega,P)$. L'**espérance** de $X$ est
$$
E(X)=\sum_{x\in X(\Omega)}x\,P(X=x)=\sum_{\omega\in\Omega}X(\omega)\,P(\{\omega\}).
$$
C'est la moyenne des valeurs de $X$ pondérée par leurs probabilités. Pour une variable discrète infinie ou à densité, la définition demande une hypothèse de convergence (voir [[variables-discretes]] et [[variables-a-densite]]).

## Énoncé

Pour des variables $X,Y$ sur $(\Omega,P)$ fini et $a,b\in\mathbb{R}$ :

1. **Linéarité.** $E(aX+bY)=aE(X)+bE(Y)$ ; en particulier $E(aX+b)=aE(X)+b$. Aucune hypothèse d'indépendance n'est nécessaire.
2. **Positivité, croissance.** Si $X\geq 0$, alors $E(X)\geq 0$ ; si $X\leq Y$, alors $E(X)\leq E(Y)$.
3. **Transfert.** Pour $f:X(\Omega)\to\mathbb{R}$, $E(f(X))=\sum_{x\in X(\Omega)}f(x)\,P(X=x)$ : on n'a pas besoin de la loi de $f(X)$.
4. Pour un événement $A$, $E(\mathbf{1}_A)=P(A)$.

## Exemples et contre-exemples

- Nombre de points fixes d'une permutation aléatoire uniforme de $\llbracket 1,n\rrbracket$ : $N=\sum_{i=1}^n\mathbf{1}_{A_i}$ où $A_i$ = « $i$ est fixe », $P(A_i)=\frac1n$, donc $E(N)=1$, alors que les $A_i$ ne sont pas indépendants.
- En général $E(XY)\neq E(X)E(Y)$ : si $X$ suit la loi uniforme sur $\{-1,1\}$, $E(X)=0$ et $E(X\cdot X)=1$.
- En général $E(f(X))\neq f(E(X))$ : $E(X^2)\geq E(X)^2$, avec égalité si et seulement si $X$ est presque sûrement constante.

## Erreurs classiques

- Croire que la linéarité exige l'indépendance (c'est le produit qui l'exige).
- Écrire $E(1/X)=1/E(X)$ ou $E(X^2)=E(X)^2$.
- Interpréter l'espérance comme une valeur « la plus probable » ou forcément prise par $X$ (pour un dé, $E(X)=3{,}5$).

## À l'oral

Leçon 03 ; l'interprétation comme moyenne à long terme renvoie à la [[loi-grands-nombres|loi des grands nombres]]. En première, l'espérance est introduite comme moyenne pondérée, avec l'exemple des jeux équitables ($E(G)=0$).
