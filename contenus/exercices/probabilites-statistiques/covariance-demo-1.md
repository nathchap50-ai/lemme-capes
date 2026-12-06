---
id: covariance-demo-1
type: demonstration
titre: "Le coefficient de corrélation est entre -1 et 1"
notions: [covariance]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $X$ et $Y$ deux variables aléatoires sur un espace probabilisé fini, avec $V(X)>0$.

1. Montre que pour tout réel $t$, $V(Y-tX)=V(Y)-2t\operatorname{Cov}(X,Y)+t^2V(X)$.
2. En déduis que $|\operatorname{Cov}(X,Y)|\leq\sigma(X)\sigma(Y)$.
3. Montre que si $|\operatorname{Cov}(X,Y)|=\sigma(X)\sigma(Y)$, alors il existe des réels $a$ et $b$ tels que $Y=aX+b$ presque sûrement.

## Indices
1. Utilise la bilinéarité et la symétrie de la covariance, avec $V(Z)=\operatorname{Cov}(Z,Z)$.
2. Un trinôme de coefficient dominant strictement positif qui reste positif a un discriminant négatif ou nul.
3. Discriminant nul : le trinôme s'annule en un réel $t_0$. Que dire d'une variable de variance nulle ?

## Étape clé
Interpréter la positivité de la variance comme la positivité d'un trinôme du second degré en $t$.

## Corrigé
**1.** Par bilinéarité et symétrie,
$$
V(Y-tX)=\operatorname{Cov}(Y-tX,Y-tX)=V(Y)-2t\operatorname{Cov}(X,Y)+t^2V(X).
$$

**2.** Ce trinôme en $t$ a un coefficient dominant $V(X)>0$ et reste positif (c'est une variance) : son discriminant est négatif ou nul,
$$
4\operatorname{Cov}(X,Y)^2-4V(X)V(Y)\leq 0,
$$
d'où $|\operatorname{Cov}(X,Y)|\leq\sigma(X)\sigma(Y)$.

**3.** En cas d'égalité, le discriminant est nul et le trinôme s'annule en $t_0=\frac{\operatorname{Cov}(X,Y)}{V(X)}$. Alors $V(Y-t_0X)=0$, donc $Y-t_0X$ est presque sûrement constante, égale à $b=E(Y)-t_0E(X)$ : $Y=t_0X+b$ presque sûrement.

Si de plus $V(Y)>0$, on obtient $\rho(X,Y)\in[-1,1]$, avec $|\rho|=1$ exactement dans le cas affine.

## Erreurs fréquentes
- Oublier l'hypothèse $V(X)>0$, sans laquelle le trinôme dégénère (si $V(X)=0$, la covariance est nulle et l'inégalité est évidente).
- Conclure $Y=t_0X+b$ « partout » : on n'obtient l'égalité qu'avec probabilité $1$.
