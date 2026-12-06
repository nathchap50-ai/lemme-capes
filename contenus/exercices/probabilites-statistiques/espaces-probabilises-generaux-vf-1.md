---
id: espaces-probabilises-generaux-vf-1
type: vrai-faux
titre: "Un entier choisi au hasard"
notions: [espaces-probabilises-generaux]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: [capes-ext-bac3-2027]
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : il existe une probabilité $P$ sur $\big(\mathbb{N},\mathcal{P}(\mathbb{N})\big)$ telle que $P(\{n\})=P(\{0\})$ pour tout $n\in\mathbb{N}$.

## Indices
1. Note $c=P(\{0\})$ et écris $\mathbb{N}$ comme réunion dénombrable de singletons deux à deux disjoints.
2. Distingue $c=0$ et $c>0$.

## Étape clé
Appliquer la $\sigma$-additivité à la réunion $\mathbb{N}=\bigcup_n\{n\}$.

## Corrigé
**Faux.** Supposons qu'une telle probabilité existe et notons $c=P(\{0\})\geq 0$. Les singletons $\{n\}$ sont deux à deux disjoints et de réunion $\mathbb{N}$, donc par $\sigma$-additivité
$$
1=P(\mathbb{N})=\sum_{n=0}^{+\infty}P(\{n\})=\sum_{n=0}^{+\infty}c.
$$
Si $c=0$, la somme vaut $0$ ; si $c>0$, la série diverge vers $+\infty$. Dans les deux cas, contradiction. Il n'existe donc pas de « tirage au hasard uniforme » d'un entier naturel.

## Erreurs fréquentes
- Proposer $c=\frac{1}{+\infty}$ : ce n'est pas un réel.
- Penser qu'on peut prendre $c=0$ et « compenser » : la $\sigma$-additivité impose une somme nulle.
