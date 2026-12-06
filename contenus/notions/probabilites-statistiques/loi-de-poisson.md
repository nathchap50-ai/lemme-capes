---
id: loi-de-poisson
titre: "Loi de Poisson"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-discretes]]", "[[fonction-exponentielle]]"]
ouvre_sur: []
voir_aussi: ["[[loi-binomiale]]", "[[developpements-serie-entiere]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\lambda>0$. Une variable aléatoire $X$ suit la **loi de Poisson** de paramètre $\lambda$, noté $X\sim\mathcal{P}(\lambda)$, si $X(\Omega)\subset\mathbb{N}$ et
$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}\quad\text{pour tout }k\in\mathbb{N}.
$$
C'est bien une loi : les termes sont positifs et $\sum_{k=0}^{+\infty}\frac{\lambda^k}{k!}=e^{\lambda}$.

## Énoncé

1. Si $X\sim\mathcal{P}(\lambda)$, alors $E(X)=\lambda$ et $V(X)=\lambda$.
   Preuve : $E(X)=e^{-\lambda}\sum_{k\geq 1}\frac{\lambda^k}{(k-1)!}=\lambda$ et $E(X(X-1))=e^{-\lambda}\sum_{k\geq 2}\frac{\lambda^k}{(k-2)!}=\lambda^2$, donc $V(X)=\lambda^2+\lambda-\lambda^2=\lambda$.
2. **Somme.** Si $X\sim\mathcal{P}(\lambda)$ et $Y\sim\mathcal{P}(\mu)$ sont indépendantes, alors $X+Y\sim\mathcal{P}(\lambda+\mu)$ (formule du binôme dans la loi de la somme).
3. **Approximation de la loi binomiale.** Si, pour tout $n$, $X_n\sim\mathcal{B}(n,p_n)$ avec $np_n\to\lambda>0$, alors pour tout $k\in\mathbb{N}$, $P(X_n=k)\xrightarrow[n\to+\infty]{}e^{-\lambda}\frac{\lambda^k}{k!}$. D'où le nom de « loi des événements rares ».

## Exemples et contre-exemples

- Un standard reçoit en moyenne 3 appels par minute, modélisés par $\mathcal{P}(3)$ : $P(X=0)=e^{-3}\approx 0{,}050$ et $P(X\leq 2)=e^{-3}\left(1+3+\frac92\right)=8{,}5\,e^{-3}\approx 0{,}423$.
- $\mathcal{B}(100;\,0{,}02)$ et $\mathcal{P}(2)$ : $P(X=0)$ vaut $0{,}98^{100}\approx 0{,}133$ contre $e^{-2}\approx 0{,}135$.
- Un modèle de Poisson est inadapté si la variance observée est nettement différente de la moyenne.

## Erreurs classiques

- Écrire $V(X)=\lambda^2$ ou $\sigma(X)=\lambda$.
- Oublier le terme $k=0$ dans $P(X\leq k)$, ou faire commencer la loi à $k=1$.
- Appliquer l'approximation binomiale-Poisson sans que $p$ soit petit et $np$ modéré.
- Additionner des paramètres sans hypothèse d'indépendance.

## À l'oral

Leçon 03 (variables aléatoires discrètes) ; hors programme du lycée. Bon exemple de [[variables-discretes|variable discrète infinie]] dont l'espérance se calcule avec la série de l'exponentielle.
