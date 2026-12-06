---
notions: [esperance]
origine: lemme
relecture: a-relire
---

## Définition de l'espérance d'une variable finie {#definition}
$E(X)=\sum_{x\in X(\Omega)}x\,P(X=x)=\sum_{\omega\in\Omega}X(\omega)P(\{\omega\})$ : moyenne des valeurs pondérée par leurs probabilités.

## La linéarité de l'espérance demande-t-elle l'indépendance ? {#linearite}
Non : $E(aX+bY)=aE(X)+bE(Y)$ pour toutes variables $X,Y$ et tous réels $a,b$. C'est $E(XY)=E(X)E(Y)$ qui demande l'indépendance.

## Énonce le théorème de transfert {#transfert}
$E(f(X))=\sum_{x\in X(\Omega)}f(x)P(X=x)$ : on n'a pas besoin de la loi de $f(X)$.

## Espérance d'une indicatrice {#indicatrice}
$E(\mathbf{1}_A)=P(A)$. Avec la linéarité, cela permet de calculer l'espérance d'un nombre d'événements réalisés sans connaître sa loi.

## A-t-on $E(X^2)=E(X)^2$ ? {#carre}
Non : $E(X^2)-E(X)^2=V(X)\geq 0$, avec égalité seulement si $X$ est constante presque sûrement. Pour $X$ uniforme sur $\{-1,1\}$, $E(X^2)=1$ et $E(X)^2=0$.

## Que signifie « jeu équitable » ? {#equitable}
Le gain algébrique $G$ vérifie $E(G)=0$. L'espérance s'interprète comme le gain moyen sur un grand nombre de parties (loi des grands nombres).
