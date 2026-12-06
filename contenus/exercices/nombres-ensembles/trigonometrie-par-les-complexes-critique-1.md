---
id: trigonometrie-par-les-complexes-critique-1
type: critique
titre: "Un carré négatif"
notions: [trigonometrie-par-les-complexes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [euler-sinus-sans-2i]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève linéarise $\sin^2 x$. Trouve la ligne fautive, puis corrige le résultat.

## Raisonnement
1. D'après la formule d'Euler, $\sin x = \frac{e^{ix} - e^{-ix}}{2}$.
2. Donc $\sin^2 x = \frac{e^{2ix} - 2 + e^{-2ix}}{4}$.
3. Donc $\sin^2 x = \frac{2\cos 2x - 2}{4}$.
4. Donc $\sin^2 x = \frac{\cos 2x - 1}{2}$.

## Indices
1. Teste le résultat en $x = \frac{\pi}{2}$.
2. Un carré de réel peut-il être négatif ?
3. Relis la formule d'Euler pour le sinus.

## Étape clé
Repérer que le résultat est toujours négatif ou nul, donc faux, et remonter à la formule d'Euler.

## Corrigé
**La ligne 1 est fausse** : $\sin x = \frac{e^{ix} - e^{-ix}}{2i}$. Le résultat de l'élève donne $\sin^2\frac{\pi}{2} = \frac{-1 - 1}{2} = -1$, ce qui est absurde. Les lignes 2 à 4 sont des calculs justes à partir de la ligne 1.

Avec la bonne formule, $(2i)^2 = -4$ :
$$
\sin^2 x = \frac{e^{2ix} - 2 + e^{-2ix}}{-4} = \frac{2\cos 2x - 2}{-4} = \frac{1 - \cos 2x}{2} .
$$
Contrôle : en $x = \frac{\pi}{2}$, on obtient $\frac{1 + 1}{2} = 1$.

## Erreurs fréquentes
- Accuser la ligne 3 : $e^{2ix} + e^{-2ix} = 2\cos 2x$ est juste.
- Ne pas contrôler le résultat sur une valeur simple.
