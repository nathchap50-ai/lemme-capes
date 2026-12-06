---
id: variables-aleatoires-finies-critique-1
type: critique
titre: "Loi d'un carré"
notions: [variables-aleatoires-finies]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $\{-1,0,1,2\}$ et $Y=X^2$. Un élève détermine la loi de $Y$. Trouve la ligne fautive, puis donne la loi correcte.

## Raisonnement
1. Chaque valeur de $X$ a probabilité $\frac14$.
2. $Y$ prend les valeurs $0$, $1$ et $4$.
3. $P(Y=1)=P(X=1)=\frac14$.
4. $P(Y=0)=P(X=0)=\frac14$ et $P(Y=4)=P(X=2)=\frac14$.

## Indices
1. Additionne les probabilités trouvées : obtiens-tu $1$ ?
2. Quelles valeurs de $X$ donnent $Y=1$ ?

## Étape clé
Écrire l'événement $(Y=1)$ comme un ensemble d'issues : $(Y=1)=(X=-1)\cup(X=1)$.

## Corrigé
**La ligne 3 est fausse.** $X^2=1$ si et seulement si $X=1$ ou $X=-1$, donc $(Y=1)=(X=-1)\cup(X=1)$, réunion disjointe, et $P(Y=1)=\frac14+\frac14=\frac12$. La ligne 4 est correcte : $X^2=4$ n'a ici que la solution $X=2$, car $-2\notin X(\Omega)$.

Loi de $Y$ : $P(Y=0)=\frac14$, $P(Y=1)=\frac12$, $P(Y=4)=\frac14$, de somme $1$. Le contrôle de la somme aurait révélé l'erreur ($\frac34\neq 1$).

## Erreurs fréquentes
- Corriger la ligne 4 au lieu de la ligne 3 en écrivant $P(Y=4)=P(X=2)+P(X=-2)$ : $-2$ n'est pas une valeur de $X$.
