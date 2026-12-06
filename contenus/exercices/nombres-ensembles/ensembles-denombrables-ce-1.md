---
id: ensembles-denombrables-ce-1
type: contre-exemple
titre: "Deux parties dénombrables, disjointes et denses"
notions: [ensembles-denombrables]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [dense-signifie-infini]
origine: lemme
relecture: a-relire
---

## Énoncé
On entend parfois : « une partie dense de $\mathbb{R}$ est “grosse”, donc deux parties denses se rencontrent ». Réfute cette idée : donne deux parties $A$ et $B$ de $\mathbb{R}$, **dénombrables**, **disjointes** et toutes deux **denses** dans $\mathbb{R}$. Vérifie les trois propriétés.

## Indices
1. Pense à $\mathbb{Q}$ et à un translaté de $\mathbb{Q}$.
2. Translate par un irrationnel.
3. Pour la densité du translaté, applique la densité de $\mathbb{Q}$ à un intervalle translaté.

## Étape clé
Montrer que $\mathbb{Q}$ et $\sqrt{2} + \mathbb{Q}$ sont disjoints : c'est là qu'intervient l'irrationalité de $\sqrt{2}$.

## Corrigé
Prenons $A = \mathbb{Q}$ et $B = \sqrt{2} + \mathbb{Q} = \{\sqrt{2} + r \mid r \in \mathbb{Q}\}$.

**Dénombrables.** $\mathbb{Q}$ est dénombrable, et $r \mapsto \sqrt{2} + r$ est une bijection de $\mathbb{Q}$ sur $B$.

**Disjointes.** Si $\sqrt{2} + r = r'$ avec $r, r' \in \mathbb{Q}$, alors $\sqrt{2} = r' - r \in \mathbb{Q}$ : contradiction. Donc $A \cap B = \varnothing$.

**Denses.** $\mathbb{Q}$ est dense. Pour $B$ : soient $a < b$ ; par densité de $\mathbb{Q}$, il existe $r \in\, ]a - \sqrt{2}, b - \sqrt{2}[$, et alors $\sqrt{2} + r \in B \cap\, ]a, b[$.

La densité n'a donc rien à voir avec la « taille » au sens du cardinal : deux parties dénombrables peuvent être denses sans se rencontrer, et $\mathbb{R} \setminus \mathbb{Q}$, non dénombrable, est dense comme $\mathbb{Q}$.

## Erreurs fréquentes
- Proposer $\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ : elles sont disjointes et denses, mais la seconde n'est pas dénombrable.
- Translater par un rationnel : on retrouve $\mathbb{Q}$.
