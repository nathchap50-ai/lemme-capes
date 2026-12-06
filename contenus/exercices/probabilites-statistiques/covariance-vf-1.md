---
id: covariance-vf-1
type: vrai-faux
titre: "Covariance nulle et variance d'une somme"
notions: [covariance]
geste: rappeler
difficulte: 1
duree: 6
profils: [capes-ext-bac3-2027]
confusions: [covariance-nulle-donc-independance]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $\operatorname{Cov}(X,Y)=0$, alors $V(X+Y)=V(X)+V(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.

## Indices
1. Écris la formule générale de $V(X+Y)$.
2. Où l'indépendance intervient-elle dans l'additivité des variances ?

## Étape clé
Voir que l'additivité de la variance ne dépend que de la covariance, pas de l'indépendance elle-même.

## Corrigé
**Vrai.** Pour toutes variables admettant une variance, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$. Si la covariance est nulle, $V(X+Y)=V(X)+V(Y)$. L'indépendance n'est qu'une condition suffisante pour avoir $\operatorname{Cov}(X,Y)=0$.

Exemple : $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$ ne sont pas indépendantes, mais $\operatorname{Cov}(X,Y)=0$ ; on vérifie $V(X)=\frac23$, $V(Y)=\frac23-\frac49=\frac29$, et $X+Y$ prend les valeurs $0$, $0$, $2$ (pour $X=-1,0,1$), donc $V(X+Y)=\frac43-\frac49=\frac89=\frac23+\frac29$.

## Erreurs fréquentes
- Répondre « faux » en croyant que l'indépendance est nécessaire : elle est seulement suffisante.
