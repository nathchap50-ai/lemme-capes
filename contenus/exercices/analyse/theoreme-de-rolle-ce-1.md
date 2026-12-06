---
id: theoreme-de-rolle-ce-1
type: contre-exemple
titre: "Rolle sans continuité aux bornes"
notions: [theoreme-de-rolle]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [rolle-sans-continuite-aux-bornes]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : [0,1] \to \mathbb{R}$, dérivable sur $]0,1[$, telle que $f(0) = f(1)$, mais dont la dérivée ne s'annule en aucun point de $]0,1[$. Quelle hypothèse du théorème de Rolle n'est pas satisfaite ?

## Indices
1. Si $f$ était continue sur $[0,1]$, le théorème de Rolle s'appliquerait : il faut une discontinuité.
2. Où placer la discontinuité, sachant que $f$ est dérivable (donc continue) sur $]0,1[$ ?
3. Pars de $x \mapsto x$ et modifie une seule valeur.

## Étape clé
Comprendre que la seule hypothèse qu'on peut casser est la continuité **en $0$ ou en $1$**, puisque la dérivabilité sur $]0,1[$ entraîne la continuité sur $]0,1[$.

## Corrigé
Soit $f(x) = x$ pour $x \in [0,1[$ et $f(1) = 0$.

- $f$ coïncide avec $x \mapsto x$ sur l'ouvert $]0,1[$, donc y est dérivable avec $f'(x) = 1$.
- $f(0) = 0 = f(1)$.
- $f'(x) = 1 \neq 0$ pour tout $x \in \,]0,1[$.

L'hypothèse non satisfaite est la continuité sur $[0,1]$ : $\lim_{x \to 1^-} f(x) = 1 \neq 0 = f(1)$, donc $f$ n'est pas continue en $1$. Graphiquement, la courbe « saute » en $1$ : la valeur $f(1)$ est égale à $f(0)$ sans que la courbe ait eu à redescendre.

## Erreurs fréquentes
- Proposer $x \mapsto |x - \frac12|$ : elle est continue, mais pas dérivable en $\frac12$, et $f(0) = f(1)$ ; cela casse une autre hypothèse (la dérivabilité) et ne répond pas à l'énoncé, qui impose la dérivabilité sur $]0,1[$.
- Proposer une fonction non définie en $1$ : l'énoncé demande une fonction définie sur $[0,1]$.
