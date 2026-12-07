---
id: loi-exponentielle-vf-1
type: vrai-faux
titre: "Minimum de deux durées exponentielles"
notions: [loi-exponentielle, variables-independantes]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
$X\sim\mathcal{E}(\lambda)$ et $Y\sim\mathcal{E}(\mu)$ sont indépendantes. Vrai ou faux : $\min(X,Y)$ suit la loi exponentielle de paramètre $\lambda+\mu$.

## Indices
1. Pour $t\geq 0$, écris l'événement $(\min(X,Y)>t)$ à l'aide de $(X>t)$ et $(Y>t)$.
2. Utilise l'indépendance.
3. Une variable dont la fonction de répartition est celle de $\mathcal{E}(\nu)$ suit $\mathcal{E}(\nu)$.

## Étape clé
L'égalité d'événements $(\min(X,Y)>t)=(X>t)\cap(Y>t)$.

## Corrigé
**Vrai.** Soit $M=\min(X,Y)$. Pour $t\geq 0$, $M>t$ si et seulement si $X>t$ et $Y>t$. Par indépendance,
$$
P(M>t)=P(X>t)P(Y>t)=e^{-\lambda t}e^{-\mu t}=e^{-(\lambda+\mu)t}.
$$
Pour $t<0$, $(M\leq t)=(X\leq t)\cup(Y\leq t)$, donc $P(M\leq t)\leq P(X\leq t)+P(Y\leq t)=0$. La fonction de répartition de $M$ est donc $t\mapsto 1-e^{-(\lambda+\mu)t}$ sur $[0,+\infty[$ et $0$ avant : c'est celle de $\mathcal{E}(\lambda+\mu)$, et la loi est déterminée par la fonction de répartition.

Interprétation : un système de deux composants en série tombe en panne au premier défaut ; sa durée de vie moyenne est $\frac{1}{\lambda+\mu}$.

## Erreurs fréquentes
- Écrire $(M>t)=(X>t)\cup(Y>t)$.
- Additionner les espérances : $E(M)=\frac{1}{\lambda+\mu}$, pas $\frac1\lambda+\frac1\mu$.
