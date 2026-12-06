---
id: suites-arithmetico-geometriques-critique-1
type: critique
titre: "Une suite croissante qui « converge » vers −1"
notions: [suites-arithmetico-geometriques, limite-monotone-suites]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [croissante-donc-convergente, passage-limite-sans-convergence]
ligne_fautive: 3
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2026, voie bac+3, deuxième épreuve écrite, partie 1, exercice 3 (analyse d'une réponse rédigée)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19734/download
page: 3
---

## Énoncé
*Situation inspirée du sujet cité en source, réécrite.*

On pose $u_0 = 1$ et $u_{n+1} = 2u_n + 1$ pour tout $n \in \mathbb{N}$. À la question « la suite $(u_n)$ converge-t-elle ? », une copie propose le raisonnement ci-dessous. Repère la première ligne fausse, explique pourquoi, puis donne une réponse correcte.

## Raisonnement
1. Par récurrence, $u_n \geq 0$ pour tout $n$ : $u_0 = 1 \geq 0$, et si $u_n \geq 0$ alors $u_{n+1} = 2u_n + 1 \geq 1 \geq 0$.
2. Pour tout $n$, $u_{n+1} - u_n = u_n + 1 > 0$, donc $(u_n)$ est strictement croissante.
3. Une suite croissante est convergente, donc $(u_n)$ converge vers un réel $\ell$.
4. Comme $x \mapsto 2x + 1$ est continue sur $\mathbb{R}$, on peut passer à la limite : $\ell = 2\ell + 1$, d'où $\ell = -1$.

## Indices
1. Calcule quelques termes : $u_1$, $u_2$, $u_3$.
2. Le théorème de la limite monotone a deux hypothèses.
3. La ligne 4 contredit la ligne 1 : une limite de termes positifs ne peut pas être négative.

## Étape clé
Le théorème de la limite monotone exige que la suite croissante soit **majorée** ; sans cela, elle peut tendre vers $+\infty$.

## Corrigé
Les lignes 1 et 2 sont correctes. La **ligne 3** est fausse : une suite croissante converge si et seulement si elle est majorée. La suite $n \mapsto n$ est croissante et tend vers $+\infty$.

La ligne 4 utilise un argument juste (si la suite converge, sa limite est un point fixe de la fonction continue $x \mapsto 2x+1$) mais appliqué à une convergence non établie. Le résultat obtenu trahit d'ailleurs l'erreur : comme $u_n \geq 0$ pour tout $n$, une limite éventuelle serait positive par passage à la limite dans les inégalités larges, ce qui exclut $-1$. On conclut même, par l'absurde, que $(u_n)$ ne converge pas.

Réponse correcte. Le point fixe de $x \mapsto 2x + 1$ est $-1$ ; la suite $(u_n + 1)$ vérifie $u_{n+1} + 1 = 2(u_n + 1)$ : elle est géométrique de raison $2$ et de premier terme $2$. Donc $u_n = 2^{n+1} - 1$ pour tout $n$, et $u_n \to +\infty$ : la suite diverge.

## Erreurs fréquentes
- Signaler seulement la ligne 4 : elle ne fait que suivre la ligne 3.
- Corriger en écrivant « la suite n'est pas majorée » sans le démontrer : la formule explicite, ou l'inégalité $u_n \geq n + 1$ obtenue par récurrence, le justifie.
