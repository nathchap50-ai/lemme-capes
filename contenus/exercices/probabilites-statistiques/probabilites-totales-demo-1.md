---
id: probabilites-totales-demo-1
type: demonstration
titre: "Démontrer la formule des probabilités totales"
notions: [probabilites-totales]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [systeme-incomplet]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(\Omega,P)$ un espace probabilisé fini.

1. Soit $(A_1,\dots,A_n)$ un système complet d'événements avec $P(A_i)>0$ pour tout $i$, et $B$ un événement. Démontre que $P(B)=\sum_{i=1}^{n}P(A_i)P_{A_i}(B)$.
2. Montre par un exemple que la formule peut être fausse si les $A_i$ sont deux à deux incompatibles mais de réunion différente de $\Omega$.

## Indices
1. Écris $B=B\cap\Omega$ et distribue l'intersection sur la réunion des $A_i$.
2. Les événements $B\cap A_i$ sont-ils deux à deux incompatibles ?
3. Pour la question 2, prends un dé, $A_1=\{1,2\}$, $A_2=\{3\}$ et $B=\{6\}$.

## Étape clé
L'égalité $B=\bigcup_i(B\cap A_i)$ utilise la réunion égale à $\Omega$ ; l'additivité utilise l'incompatibilité deux à deux.

## Corrigé
**1.** Comme $\bigcup_{i=1}^nA_i=\Omega$,
$$
B=B\cap\Omega=\bigcup_{i=1}^{n}(B\cap A_i).
$$
Pour $i\neq j$, $(B\cap A_i)\cap(B\cap A_j)\subset A_i\cap A_j=\varnothing$ : ces événements sont deux à deux incompatibles. Par additivité, $P(B)=\sum_{i=1}^nP(B\cap A_i)$. Enfin, comme $P(A_i)>0$, la formule des probabilités composées donne $P(B\cap A_i)=P(A_i)P_{A_i}(B)$, d'où le résultat.

**2.** Avec un dé équilibré, $A_1=\{1,2\}$ et $A_2=\{3\}$ sont incompatibles, de probabilités non nulles, mais $A_1\cup A_2\neq\Omega$. Pour $B=\{6\}$ : $P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)=0$, alors que $P(B)=\frac16$. La somme ne donne que $P\big(B\cap(A_1\cup A_2)\big)$.

## Erreurs fréquentes
- Additionner les $P(B\cap A_i)$ sans justifier leur incompatibilité deux à deux.
- Oublier l'hypothèse $P(A_i)>0$ au moment d'écrire $P_{A_i}(B)$.
