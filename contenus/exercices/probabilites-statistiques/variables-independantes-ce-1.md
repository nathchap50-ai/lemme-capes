---
id: variables-independantes-ce-1
type: contre-exemple
titre: "Covariance nulle sans indépendance"
notions: [variables-independantes, covariance]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [covariance-nulle-donc-independance]
origine: lemme
relecture: a-relire
---

## Énoncé
Construis deux variables aléatoires finies $X$ et $Y$ telles que $E(XY)=E(X)E(Y)$ sans que $X$ et $Y$ soient indépendantes. Vérifie les deux propriétés.

## Indices
1. Prends $Y$ fonction de $X$ : elles ne seront certainement pas indépendantes.
2. Une loi symétrique par rapport à $0$ rend $E(X)$ et $E(X^3)$ nuls.
3. Essaie $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$.

## Étape clé
Pour montrer la non-indépendance, il suffit d'**un** couple $(x,y)$ qui contredit la factorisation.

## Corrigé
Soit $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$, à valeurs dans $\{0,1\}$ avec $P(Y=0)=\frac13$ et $P(Y=1)=\frac23$.

*Égalité.* $E(X)=\frac{-1+0+1}{3}=0$ et $XY=X^3=X$ (car $x^3=x$ pour $x\in\{-1,0,1\}$), donc $E(XY)=0=E(X)E(Y)$.

*Non-indépendance.* $(X=0)\cap(Y=1)=\varnothing$, donc $P\big((X=0)\cap(Y=1)\big)=0$, alors que $P(X=0)P(Y=1)=\frac13\times\frac23=\frac29\neq 0$.

Ainsi $E(XY)=E(X)E(Y)$ (ou $\operatorname{Cov}(X,Y)=0$) n'entraîne pas l'indépendance, alors même que $Y$ est entièrement déterminée par $X$.

## Erreurs fréquentes
- Vérifier la factorisation sur un seul couple favorable et conclure à l'indépendance : il faut tous les couples pour l'indépendance, un seul pour la contredire.
