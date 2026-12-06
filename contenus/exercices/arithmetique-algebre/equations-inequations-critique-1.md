---
id: equations-inequations-critique-1
type: critique
titre: "Multiplier par un dénominateur"
notions: [equations-inequations]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [multiplier-inequation-signe-inconnu]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout dans $\mathbb{R} \setminus \{2\}$ l'inéquation $\dfrac{x + 1}{x - 2} \geq 1$. Trouve la ligne fautive et résous correctement.

## Raisonnement
1. En multipliant les deux membres par $x - 2$ : $x + 1 \geq x - 2$.
2. Cela donne $1 \geq -2$, ce qui est toujours vrai.
3. L'ensemble des solutions est $\mathbb{R} \setminus \{2\}$.

## Indices
1. Teste $x = 0$ dans l'inéquation de départ.
2. Quel est le signe de $x - 2$ ?
3. Étudie le signe de $\frac{x + 1}{x - 2} - 1$.

## Étape clé
Ramener à « quotient $\geq 0$ » plutôt que multiplier par une expression de signe variable.

## Corrigé
Pour $x = 0$ : $\frac{1}{-2} = -\frac12 < 1$. Le résultat est faux.

**La ligne 1 est fausse** : multiplier par $x - 2$ ne conserve le sens de l'inégalité que si $x - 2 > 0$.

Résolution : $\frac{x + 1}{x - 2} - 1 = \frac{3}{x - 2}$, et $\frac{3}{x - 2} \geq 0 \iff x - 2 > 0$. L'ensemble des solutions est $]2, +\infty[$.
