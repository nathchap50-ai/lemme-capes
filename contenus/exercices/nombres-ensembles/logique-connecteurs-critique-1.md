---
id: logique-connecteurs-critique-1
type: critique
titre: "Une équation irrationnelle et une équivalence abusive"
notions: [logique-connecteurs]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [equivalence-non-justifiee]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
On résout dans $[-2, +\infty[$ l'équation $\sqrt{x + 2} = x$. Trouve la ligne fautive du raisonnement suivant et donne l'ensemble des solutions.

## Raisonnement
1. $\sqrt{x + 2} = x \iff x + 2 = x^2$.
2. $\iff x^2 - x - 2 = 0$.
3. $\iff x = -1$ ou $x = 2$.
4. L'ensemble des solutions est $\{-1, 2\}$.

## Indices
1. Vérifie si $-1$ est solution de l'équation de départ.
2. Élever au carré donne-t-il une équivalence ? Quelle information perd-on ?
3. Un réel égal à une racine carrée est forcément positif.

## Étape clé
$\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$ : la condition $B \geq 0$ est ce qui rend l'étape réversible.

## Corrigé
**La ligne 1 est fausse** : on a seulement $\sqrt{x + 2} = x \Rightarrow x + 2 = x^2$. La réciproque est fausse, car $x^2 = x + 2$ donne $\sqrt{x + 2} = |x|$, et non $x$.

**Résolution correcte.** Pour $x \geq -2$ :
$$
\sqrt{x + 2} = x \iff \big(x \geq 0 \text{ et } x + 2 = x^2\big) \iff \big(x \geq 0 \text{ et } (x = -1 \text{ ou } x = 2)\big) \iff x = 2 .
$$
L'ensemble des solutions est $\{2\}$. Vérification : $\sqrt{4} = 2$, alors que $\sqrt{1} = 1 \neq -1$.

## Erreurs fréquentes
- Garder les équivalences et « vérifier à la fin » sans dire que les étapes n'étaient que des implications.
- Accuser la ligne 3 : la résolution du trinôme est juste.
