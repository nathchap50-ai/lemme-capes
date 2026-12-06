---
id: raisonnement-par-recurrence-demo-1
type: demonstration
titre: "L'inégalité de Bernoulli"
notions: [raisonnement-par-recurrence]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: [heredite-pour-tout-n]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $x$ un réel tel que $x \geq -1$. Démontre par récurrence que, pour tout $n \in \mathbb{N}$, $(1 + x)^n \geq 1 + nx$.

## Indices
1. Nomme l'assertion $P(n)$ ; le réel $x$ est fixé une fois pour toutes.
2. Dans l'hérédité, multiplie l'inégalité $P(n)$ par $1 + x$ : pourquoi est-ce permis ?
3. Que faire du terme $nx^2$ ?

## Étape clé
Multiplier $(1 + x)^n \geq 1 + nx$ par $1 + x$, qui est **positif** grâce à l'hypothèse $x \geq -1$.

## Corrigé
Fixons $x \geq -1$. Pour $n \in \mathbb{N}$, notons $P(n)$ : « $(1 + x)^n \geq 1 + nx$ ».

**Initialisation.** $(1 + x)^0 = 1 = 1 + 0 \cdot x$ : $P(0)$ est vraie.

**Hérédité.** Soit $n \in \mathbb{N}$ tel que $P(n)$ soit vraie. Comme $1 + x \geq 0$, on peut multiplier l'inégalité par $1 + x$ :
$$
(1 + x)^{n+1} \geq (1 + nx)(1 + x) = 1 + (n+1)x + nx^2 \geq 1 + (n+1)x ,
$$
car $nx^2 \geq 0$. Donc $P(n+1)$ est vraie.

**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout $n \in \mathbb{N}$.

## Erreurs fréquentes
- Multiplier l'inégalité par $1 + x$ sans justifier son signe : c'est le seul endroit où sert l'hypothèse $x \geq -1$.
- Écrire « supposons $P(n)$ vraie pour tout $n$ » dans l'hérédité.
