---
id: covariance
titre: "Covariance et coefficient de corrélation"
domaine: probabilites-statistiques
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[variables-independantes]]", "[[variance-ecart-type]]"]
ouvre_sur: []
voir_aussi: ["[[cauchy-schwarz]]", "[[series-deux-variables]]", "[[moindres-carres]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $X$ et $Y$ deux variables aléatoires admettant un moment d'ordre $2$ (automatique sur un univers fini).

- La **covariance** de $X$ et $Y$ est $\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)=E(XY)-E(X)E(Y)$.
- Si $\sigma(X)>0$ et $\sigma(Y)>0$, le **coefficient de corrélation linéaire** est $\rho(X,Y)=\dfrac{\operatorname{Cov}(X,Y)}{\sigma(X)\sigma(Y)}$.

## Énoncé

1. $\operatorname{Cov}$ est une forme bilinéaire symétrique positive, et $\operatorname{Cov}(X,X)=V(X)$.
2. $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$ ; plus généralement $V\big(\sum_{i=1}^nX_i\big)=\sum_{i=1}^nV(X_i)+2\sum_{1\leq i<j\leq n}\operatorname{Cov}(X_i,X_j)$.
3. Si $X$ et $Y$ sont indépendantes, $\operatorname{Cov}(X,Y)=0$. **La réciproque est fausse.**
4. **Cauchy-Schwarz.** $|\operatorname{Cov}(X,Y)|\leq\sigma(X)\sigma(Y)$, donc $\rho(X,Y)\in[-1,1]$. De plus $|\rho(X,Y)|=1$ si et seulement s'il existe des réels $a\neq 0$ et $b$ tels que $Y=aX+b$ presque sûrement ; le signe de $\rho$ est celui de $a$.

Preuve de 4 : le polynôme $t\mapsto V(Y-tX)=V(Y)-2t\operatorname{Cov}(X,Y)+t^2V(X)$ est positif, donc son discriminant est négatif ou nul (voir [[cauchy-schwarz]]).

## Exemples et contre-exemples

- **Covariance nulle sans indépendance.** $X$ uniforme sur $\{-1,0,1\}$, $Y=X^2$ : $\operatorname{Cov}(X,Y)=E(X^3)-E(X)E(X^2)=0$, mais $P(X=0,Y=0)=\frac13\neq\frac13\cdot\frac13$. $Y$ est même une fonction de $X$.
- Si $Y=-2X+3$ et $V(X)>0$, alors $\operatorname{Cov}(X,Y)=-2V(X)$ et $\rho(X,Y)=-1$.
- Multinomiale : si $N_1$ et $N_2$ comptent les $1$ et les $2$ en $n$ lancers d'un dé équilibré, $\operatorname{Cov}(N_1,N_2)=-\frac{n}{36}$ (corrélation négative).

## Erreurs classiques

- Conclure à l'indépendance à partir d'une covariance nulle.
- Interpréter $\rho$ proche de $0$ comme « aucun lien » : $\rho$ ne mesure que la dépendance **affine**.
- Écrire $\operatorname{Cov}(aX+b,Y)=a\operatorname{Cov}(X,Y)+b$ (la constante disparaît).

## À l'oral

Oral 1 bac+3 : notion mise en jeu avec la variance d'une somme. Analogue probabiliste de la covariance et du coefficient de corrélation d'une [[series-deux-variables|série statistique double]].
