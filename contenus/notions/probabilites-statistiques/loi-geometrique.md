---
id: loi-geometrique
titre: "Loi géométrique"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-discretes]]", "[[loi-binomiale]]"]
ouvre_sur: []
voir_aussi: ["[[loi-exponentielle]]", "[[espaces-probabilises-generaux]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $p\in\,]0,1]$. Une variable aléatoire $X$ suit la **loi géométrique** de paramètre $p$, noté $X\sim\mathcal{G}(p)$, si $X(\Omega)\subset\mathbb{N}^*$ et
$$
P(X=k)=(1-p)^{k-1}p\quad\text{pour tout }k\in\mathbb{N}^*.
$$
**Convention de Lemme** (celle des programmes du lycée et du concours) : $X$ est le **rang du premier succès**, c'est-à-dire le nombre d'essais nécessaires pour obtenir le premier succès, à valeurs dans $\mathbb{N}^*$. Certains ouvrages appellent « géométrique » la loi du nombre d'échecs avant le premier succès, $Y=X-1$, à valeurs dans $\mathbb{N}$ : vérifier la convention de l'énoncé.

## Énoncé

Soit $X\sim\mathcal{G}(p)$ avec $p\in\,]0,1]$.

1. **Modèle.** Dans une suite illimitée d'épreuves de Bernoulli indépendantes de paramètre $p$, le rang du premier succès suit $\mathcal{G}(p)$, et il n'y a presque sûrement jamais « aucun succès ».
2. Pour tout $n\in\mathbb{N}$, $P(X>n)=(1-p)^n$ (les $n$ premiers essais sont des échecs).
3. Espérance et variance :

$$
E(X)=\frac1p,\qquad V(X)=\frac{1-p}{p^2}.
$$

Preuve : dérivation terme à terme de $\sum_{k\geq 0}x^k=\frac{1}{1-x}$ sur $]-1,1[$, qui donne $\sum_{k\geq 1}kx^{k-1}=\frac{1}{(1-x)^2}$ et $\sum_{k\geq 2}k(k-1)x^{k-2}=\frac{2}{(1-x)^3}$, avec $x=1-p$ (pour $p=1$, $X=1$ presque sûrement et les formules restent vraies). On conclut avec $V(X)=E(X(X-1))+E(X)-E(X)^2$.

4. **Absence de mémoire.** Si $p\in\,]0,1[$, pour tous $m,n\in\mathbb{N}$, $P_{(X>n)}(X>n+m)=P(X>m)$. Réciproquement, une variable à valeurs dans $\mathbb{N}^*$ telle que $P(X>n)>0$ pour tout $n$ et qui vérifie cette propriété suit une loi géométrique de paramètre $p=P(X=1)\in\,]0,1[$ : c'est l'analogue discret de la [[loi-exponentielle]].

## Exemples et contre-exemples

- Nombre de lancers d'un dé équilibré jusqu'au premier $6$ : $\mathcal{G}\left(\frac16\right)$, $E(X)=6$, $V(X)=30$, $P(X>10)=\left(\frac56\right)^{10}\approx 0{,}16$.
- Pour $Y=X-1$ (nombre d'échecs avant le succès) : $E(Y)=\frac{1-p}{p}$ et $V(Y)=\frac{1-p}{p^2}$, avec la même variance.

## Erreurs classiques

- Mélanger les deux conventions : écrire $P(X=k)=(1-p)^kp$ avec $X$ à valeurs dans $\mathbb{N}^*$ (la somme ne vaut plus $1$).
- Écrire $V(X)=\frac{1}{p^2}$ ou $\frac{1-p}{p}$.
- Interpréter l'absence de mémoire comme « après plusieurs échecs, le succès devient plus probable ».
- Oublier que la somme d'une série géométrique exige $|q|<1$.

## À l'oral

Leçon 03 (variables discrètes) et leçon 40 (modèles d'évolution, temps d'attente). Au lycée, la loi géométrique est étudiée dans l'option Mathématiques complémentaires de terminale, avec la convention du rang du premier succès.
