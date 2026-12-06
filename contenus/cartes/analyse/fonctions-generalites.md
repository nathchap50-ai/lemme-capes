---
notions: [fonctions-generalites]
origine: lemme
relecture: a-relire
---

## Définir « $f$ est paire » (sans oublier le domaine) {#paire}
Le domaine $D$ est symétrique ($x \in D \Rightarrow -x \in D$) et $f(-x) = f(x)$ pour tout $x \in D$.

## Définir « $f$ est majorée sur $D$ » avec des quantificateurs {#majoree}
$\exists M \in \mathbb{R},\ \forall x \in D,\ f(x) \leq M$. Le majorant ne dépend pas de $x$.

## Que vaut $f(0)$ si $f$ est impaire et définie en $0$ ? {#impaire-zero}
$f(0) = 0$, car $f(0) = -f(0)$.

## Décomposition en parties paire et impaire {#decomposition}
$f(x) = \frac{f(x) + f(-x)}{2} + \frac{f(x) - f(-x)}{2}$, de manière unique.

## Parité de la dérivée {#derivee}
$f$ dérivable paire $\Rightarrow$ $f'$ impaire ; $f$ dérivable impaire $\Rightarrow$ $f'$ paire.

## Toute primitive d'une fonction continue paire est-elle impaire ? {#primitive}
Non : seule $x \mapsto \int_0^x f(t)\,dt$ l'est. Exemple : $f = 1$, la primitive $x \mapsto x + 1$ n'est pas impaire.

## Croissante sur $]-\infty, 0[$ et sur $]0, +\infty[$ : croissante sur $\mathbb{R}^*$ ? {#reunion}
Non : $x \mapsto -\frac{1}{x}$, avec $f(-1) = 1 > f(1) = -1$.

## Une fonction bornée atteint-elle ses bornes ? {#bornes}
Pas forcément : $x \mapsto 1 - e^{-x}$ sur $[0, +\infty[$ a pour borne supérieure $1$, jamais atteinte.

## Composée de deux fonctions décroissantes {#composee}
Elle est croissante : $x \leq y \Rightarrow g(x) \geq g(y) \Rightarrow f(g(x)) \leq f(g(y))$.
