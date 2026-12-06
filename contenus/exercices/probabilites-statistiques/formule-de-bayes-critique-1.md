---
id: formule-de-bayes-critique-1
type: critique
titre: "Le sophisme du procureur"
notions: [formule-de-bayes]
geste: expliquer-oral
difficulte: 3
duree: 15
profils: []
confusions: [conditionnement-inverse, oubli-taux-de-base]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un crime a été commis dans une ville de $N=2\,000\,000$ d'habitants ; le coupable est l'un d'eux. On modélise le suspect comme un habitant choisi au hasard avant toute analyse. Un test ADN est compatible avec certitude chez le coupable, et avec probabilité $10^{-6}$ chez un innocent. Le suspect a un test compatible. Un procureur raisonne ainsi ; trouve la ligne fautive.

## Raisonnement
1. Soit $C$ = « le suspect est coupable » et $T$ = « le test est compatible ».
2. On sait que $P_{\overline{C}}(T)=10^{-6}$.
3. Donc la probabilité que le suspect soit innocent sachant que le test est compatible est $P_T(\overline{C})=10^{-6}$.
4. Le suspect est coupable avec probabilité $1-10^{-6}$.

## Indices
1. Quelle est la probabilité a priori $P(C)$ dans ce modèle ?
2. Combien d'innocents, en moyenne, ont un test compatible dans la ville ?
3. Applique la formule de Bayes pour calculer $P_T(C)$.

## Étape clé
Distinguer $P_{\overline{C}}(T)$ (rareté du profil chez les innocents) de $P_T(\overline{C})$ (probabilité d'innocence au vu du test), et tenir compte de $P(C)=\frac1N$.

## Corrigé
**La ligne 3 est fausse** : elle confond $P_{\overline{C}}(T)$ et $P_T(\overline{C})$. Dans le modèle, $P(C)=\frac1N$, $P_C(T)=1$ et $P_{\overline{C}}(T)=10^{-6}$. Par la formule de Bayes,
$$
P_T(C)=\frac{P(C)P_C(T)}{P(C)P_C(T)+P(\overline{C})P_{\overline{C}}(T)}=\frac{\frac1N}{\frac1N+\frac{N-1}{N}10^{-6}}=\frac{1}{1+(N-1)\,10^{-6}}=\frac{1}{2{,}999\,999}\approx 0{,}33.
$$
Explication : parmi les $1\,999\,999$ innocents, environ $2$ ont un profil compatible, contre un seul coupable. Le test seul ne donne qu'une chance sur trois de culpabilité ; il faut d'autres éléments.

## Erreurs fréquentes
- Croire qu'une probabilité très faible de compatibilité fortuite suffit à établir la culpabilité : c'est l'oubli du taux de base.
- Pour un exposé : présenter le raisonnement avec des effectifs (« sur deux millions d'habitants… ») est souvent plus parlant que la formule.
