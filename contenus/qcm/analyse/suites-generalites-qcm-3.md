---
id: suites-generalites-qcm-3
notions: [suites-generalites]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [signe-et-variation]
origine: lemme
relecture: a-relire
---

## Question
Pour tout $n\in\mathbb{N}$, on pose $u_n = 1 - \dfrac{1}{n+1}$. Un candidat écrit : « Pour tout $n$, $u_n \geq 0$, donc $(u_n)$ est croissante. » Que penser de cette réponse ?

## Choix
- [ ] La conclusion et l'argument sont corrects.
  > Le signe de $u_n$ ne renseigne pas sur le sens de variation : $\frac{1}{n+1}$ est positive et décroissante.
- [x] La conclusion est vraie, mais l'argument ne la justifie pas.
  > La suite est bien croissante, mais il fallait étudier le signe de $u_{n+1} - u_n$, pas celui de $u_n$.
- [x] Il fallait écrire $u_{n+1} - u_n = \dfrac{1}{n+1} - \dfrac{1}{n+2} = \dfrac{1}{(n+1)(n+2)} > 0$.
  > C'est la justification attendue : la différence est strictement positive, la suite est strictement croissante.
- [ ] La conclusion est fausse, car $(u_n)$ est majorée par $1$.
  > Une suite peut être croissante et majorée ; c'est même la situation du théorème de la limite monotone.
