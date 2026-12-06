---
id: limite-monotone-suites-vf-1
type: vrai-faux
titre: "Croissante à pas de plus en plus petits"
notions: [limite-monotone-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [croissante-donc-convergente]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)$ une suite croissante telle que $u_{n+1} - u_n \to 0$.

Vrai ou faux : $(u_n)$ converge.

## Indices
1. D'après le théorème de la limite monotone, une suite croissante converge si et seulement si elle est majorée. L'hypothèse sur les écarts donne-t-elle une majoration ?
2. Cherche une suite croissante qui tend vers $+\infty$ de plus en plus lentement.
3. Essaie $u_n = \sqrt n$, ou $u_n = \ln(n+1)$.

## Étape clé
Calculer l'écart $\sqrt{n+1} - \sqrt n$ par la quantité conjuguée.

## Corrigé
L'assertion est **fausse**. Soit $u_n = \sqrt n$. La suite est croissante, car la racine carrée est croissante sur $[0,+\infty[$. Par la quantité conjuguée,
$$
u_{n+1} - u_n = \frac{(n+1) - n}{\sqrt{n+1} + \sqrt n} = \frac{1}{\sqrt{n+1} + \sqrt n} \leq \frac{1}{\sqrt{n+1}} \longrightarrow 0,
$$
et cet écart est positif, donc il tend vers $0$ par encadrement. Pourtant $\sqrt n \to +\infty$ : pour $A > 0$, $\sqrt n \geq A$ dès que $n \geq A^2$. La suite n'est pas majorée et diverge.

## Erreurs fréquentes
- Penser que des pas qui tendent vers $0$ empêchent la suite de dépasser toute valeur : de petits pas en nombre infini peuvent faire une distance infinie.
- Confondre avec un résultat vrai : si $\sum (u_{n+1} - u_n)$ converge, alors $(u_n)$ converge (télescopage).
