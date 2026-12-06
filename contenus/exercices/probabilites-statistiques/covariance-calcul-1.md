---
id: covariance-calcul-1
type: calcul
titre: "Covariance de deux tirages sans remise"
notions: [covariance]
geste: appliquer
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [variance-additive-sans-independance]
reponse: '-\frac{3}{50}'
origine: lemme
relecture: a-relire
---

## Énoncé
Une urne contient $3$ boules rouges et $2$ noires. On tire deux boules successivement sans remise ; pour $i\in\{1,2\}$, $X_i$ vaut $1$ si la $i$-ème boule est rouge et $0$ sinon.

1. Calcule $\operatorname{Cov}(X_1,X_2)$.
2. En déduis $V(X_1+X_2)$ et compare à la variance qu'on obtiendrait avec remise.

## Indices
1. $X_1X_2=\mathbf{1}_{R_1\cap R_2}$, donc $E(X_1X_2)=P(R_1\cap R_2)$.
2. $P(R_2)=\frac35$ (probabilités totales, ou symétrie).
3. $V(X_i)=\frac35\times\frac25$.

## Étape clé
Reconnaître que le produit de deux indicatrices est l'indicatrice de l'intersection.

## Corrigé
**1.** $E(X_1)=P(R_1)=\frac35$ et, par les probabilités totales, $E(X_2)=P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac35$. De plus $X_1X_2=\mathbf{1}_{R_1\cap R_2}$ et $P(R_1\cap R_2)=\frac35\cdot\frac24=\frac{3}{10}$. Donc
$$
\operatorname{Cov}(X_1,X_2)=\frac{3}{10}-\frac35\cdot\frac35=\frac{15}{50}-\frac{18}{50}=-\frac{3}{50}.
$$

**2.** $V(X_i)=\frac35\cdot\frac25=\frac{6}{25}$, donc
$$
V(X_1+X_2)=\frac{6}{25}+\frac{6}{25}-\frac{6}{50}=\frac{12}{25}-\frac{3}{25}=\frac{9}{25}.
$$
Avec remise, les tirages seraient indépendants et $V(X_1+X_2)=\frac{12}{25}$. Le tirage sans remise réduit la dispersion : une rouge tirée en premier rend la seconde moins probable (covariance négative).

## Erreurs fréquentes
- Additionner les variances comme si les tirages étaient indépendants.
- Prendre $E(X_2)=\frac24$ en oubliant de conditionner.
