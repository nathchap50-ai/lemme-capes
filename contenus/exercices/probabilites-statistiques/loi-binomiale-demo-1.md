---
id: loi-binomiale-demo-1
type: demonstration
titre: "Espérance de la loi binomiale par le calcul"
notions: [loi-binomiale, combinaisons]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X\sim\mathcal{B}(n,p)$ avec $n\geq 1$ et $p\in[0,1]$.

1. Vérifie que $\sum_{k=0}^nP(X=k)=1$.
2. Démontre que $E(X)=np$ directement à partir de la loi, à l'aide de la formule $k\binom nk=n\binom{n-1}{k-1}$ pour $1\leq k\leq n$.
3. Donne une seconde preuve à l'aide de variables de Bernoulli.

## Indices
1. Formule du binôme appliquée à $(p+(1-p))^n$.
2. Le terme $k=0$ est nul ; après la formule du capitaine, pose $j=k-1$ et factorise $np$.
3. Écris $X$ comme somme d'indicatrices de succès.

## Étape clé
La réindexation $j=k-1$, qui fait apparaître la somme des probabilités de la loi $\mathcal{B}(n-1,p)$.

## Corrigé
**1.** Par la formule du binôme, $\sum_{k=0}^n\binom nkp^k(1-p)^{n-k}=(p+1-p)^n=1$.

**2.** Le terme $k=0$ est nul, donc
$$
E(X)=\sum_{k=1}^nk\binom nkp^k(1-p)^{n-k}=\sum_{k=1}^nn\binom{n-1}{k-1}p^k(1-p)^{n-k}.
$$
Avec $j=k-1$ :
$$
E(X)=np\sum_{j=0}^{n-1}\binom{n-1}{j}p^j(1-p)^{(n-1)-j}=np\,(p+1-p)^{n-1}=np.
$$

**3.** La loi de $X$ est celle du nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Dans ce schéma, notons $X_i$ l'indicatrice du succès à l'épreuve $i$ : $X_i\sim\mathcal{B}(p)$ et $E(X_i)=p$. Le nombre de succès est $X_1+\dots+X_n$, d'espérance $np$ par linéarité (sans besoin d'indépendance). Comme l'espérance ne dépend que de la loi, $E(X)=np$.

## Erreurs fréquentes
- Appliquer la formule du capitaine au terme $k=0$, où elle n'a pas de sens.
- Dans la seconde preuve, invoquer l'indépendance pour l'espérance : elle ne sert que pour la variance.
