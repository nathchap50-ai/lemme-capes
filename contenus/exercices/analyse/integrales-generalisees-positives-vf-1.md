---
id: integrales-generalisees-positives-vf-1
type: vrai-faux
titre: "Convergence de l'intégrale du carré"
notions: [integrales-generalisees-positives]
geste: verifier-hypotheses
difficulte: 1
duree: 7
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction continue et positive sur $]0,1]$ telle que $\int_0^1 f(t)\,\mathrm{d}t$ converge.

Assertion : « $\int_0^1 f(t)^2\,\mathrm{d}t$ converge ». Vrai ou faux ? Justifie.

## Indices
1. Cherche $f$ parmi les fonctions de Riemann $t \mapsto \frac{1}{t^\alpha}$.
2. Quelle condition sur $\alpha$ pour que $\int_0^1 \frac{\mathrm{d}t}{t^\alpha}$ converge ? Et pour $\int_0^1 \frac{\mathrm{d}t}{t^{2\alpha}}$ ?

## Étape clé
Élever au carré une fonction non bornée près de $0$ l'aggrave : l'exposant double.

## Corrigé
L'assertion est **fausse**. Prenons $f(t) = \frac{1}{\sqrt t}$, continue et positive sur $]0,1]$. On a $\int_x^1 \frac{\mathrm{d}t}{\sqrt t} = 2 - 2\sqrt x \to 2$, donc $\int_0^1 f$ converge. Mais $f(t)^2 = \frac1t$ et $\int_x^1 \frac{\mathrm{d}t}{t} = -\ln x \to +\infty$ : $\int_0^1 f^2$ diverge.

**Remarque.** Si $f$ est de plus **bornée** sur $]0,1]$, par $M$, alors $0 \leq f^2 \leq Mf$ et la comparaison donne la convergence de $\int_0^1 f^2$.

## Erreurs fréquentes
- Raisonner comme pour les séries : si $\sum u_n$ converge avec $u_n \geq 0$, alors $u_n \to 0$, donc $u_n^2 \leq u_n$ à partir d'un rang et $\sum u_n^2$ converge. Pour les intégrales, $f$ n'a aucune raison d'être petite.
- Choisir $f(t) = \frac1t$, dont l'intégrale diverge déjà.
