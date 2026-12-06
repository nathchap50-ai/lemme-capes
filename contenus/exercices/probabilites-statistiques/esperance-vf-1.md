---
id: esperance-vf-1
type: vrai-faux
titre: "Espérance nulle d'une variable positive"
notions: [esperance]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X$ une variable aléatoire sur un espace probabilisé fini. Vrai ou faux : si $X\geq 0$ et $E(X)=0$, alors $P(X=0)=1$.

## Indices
1. Écris $E(X)=\sum_{x\in X(\Omega)}xP(X=x)$ : de quel signe sont les termes ?
2. Une somme de termes positifs est nulle si et seulement si…

## Étape clé
Utiliser que chaque terme $xP(X=x)$ est positif, donc nul.

## Corrigé
**Vrai.** Comme $X\geq 0$, tout $x\in X(\Omega)$ vérifie $x\geq 0$, donc chaque terme $xP(X=x)$ de la somme $E(X)=\sum_{x\in X(\Omega)}xP(X=x)$ est positif. Une somme finie de réels positifs est nulle si et seulement si chaque terme est nul : pour tout $x>0$ de $X(\Omega)$, $P(X=x)=0$. Donc $P(X>0)=0$ et $P(X=0)=1-P(X>0)=1$.

On ne peut pas conclure que $X$ est la fonction nulle : $X$ peut être non nulle sur une issue de probabilité nulle.

## Erreurs fréquentes
- Oublier l'hypothèse $X\geq 0$ : $X$ uniforme sur $\{-1,1\}$ a une espérance nulle sans être nulle.
